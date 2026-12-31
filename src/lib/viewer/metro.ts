import type { ViewerModel, ViewerNode } from './model';
import type { Drawing, Link, MetroLine, ViewState } from './render';

/** What the metro map borrows from the card diagram. */
export interface MetroKit {
  escape(text: any): string;
  icon(name: string, size: number): string;
  iconOf(node: ViewerNode): string;
  isData(type?: string): boolean;
  measure(text: string, size: number, bold?: boolean): number;
  clip(text: string, room: number, size: number, bold?: boolean): string;
  visible(model: ViewerModel, state: ViewState): { nodes: ViewerNode[]; links: Link[] };
}

/**
 * Draws a workflow the way nf-core pipelines are drawn: steps are stations and
 * every route from a first to a last step is a coloured line.
 *
 * Positions are worked out along the direction of travel (`a`) and across it
 * (`c`), so that the same code draws left to right and top to bottom.
 *
 * Like `createRenderer`, it is embedded in the page through its source text and
 * must not refer to anything outside its own body.
 */
export function createMetro(kit: MetroKit) {
  const COLORS = ['#0a7bd1', '#22a565', '#f0a202', '#e5484d', '#8e4ec6', '#12a5a5', '#f76808', '#d6409f'];
  const PITCH = 6.5;
  const TRACK_GAP = 22;
  const BEND = 46;

  type Point = [number, number];
  /** One stretch of track inside a level, that is, inside the workflow or one open sub-workflow. */
  type Hop = { from: string; to: string; s: string; t: string; links: Link[]; lines: number[]; direct: boolean; run?: number };
  type Item = { id: string; before: number; after: number; up: number; down: number; col: number; track: number; a: number; c: number };
  type Level = {
    id: string;
    items: Item[];
    hops: Hop[];
    length: number;
    up: number;
    down: number;
    bends: { [gap: number]: number };
    rows: { [track: number]: number };
  };

  const draw = (model: ViewerModel, state: ViewState): Drawing => {
    const { nodes, links } = kit.visible(model, { ...state, split: true });
    const byId = new Map(nodes.map(n => [n.id, n]));
    const isStep = (n: ViewerNode) => n.kind !== 'input' && n.kind !== 'output';
    const isGroup = (n: ViewerNode) => n.kind === 'workflow' || n.kind === 'service';
    const steps = nodes.filter(isStep);
    const isOpen = (n: ViewerNode) => isGroup(n) && state.expanded.includes(n.id);
    const stations = steps.filter(n => !isOpen(n));
    const entry = (block: string) => `${block}/:in`;
    const exit = (block: string) => `${block}/:out`;

    // Lines cross the border of an open sub-workflow at one entry and one exit.
    const around = (id: string) => {
      const blocks: string[] = [];
      for (let up = byId.get(id)!.parent; up; up = byId.get(up)!.parent) {
        blocks.unshift(up);
      }
      return blocks;
    };
    const hops = new Map<string, Map<string, Hop>>([['', new Map()], ...steps.filter(isOpen).map(n => [n.id, new Map()] as [string, Map<string, Hop>])]);
    const itemOf = (level: string, end: string) => {
      const block = end.replace(/\/:(in|out)$/, '');
      return block === level ? end : block;
    };
    const addHop = (level: string, from: string, to: string, link: Link) => {
      const all = hops.get(level)!;
      const hop = all.get(`${from}>${to}`) ?? { from, to, s: itemOf(level, from), t: itemOf(level, to), links: [], lines: [], direct: false };
      hop.links.push(link);
      all.set(`${from}>${to}`, hop);
    };
    for (const link of links.filter(l => isStep(byId.get(l.from)!) && isStep(byId.get(l.to)!))) {
      const [leaving, entering] = [around(link.from), around(link.to)];
      while (leaving.length > 0 && leaving[0] === entering[0]) {
        leaving.shift();
        entering.shift();
      }
      let at = link.from;
      for (const block of leaving.reverse()) {
        addHop(block, at, exit(block), link);
        at = exit(block);
      }
      for (const block of entering) {
        addHop(byId.get(block)!.parent ?? '', at, entry(block), link);
        at = entry(block);
      }
      addHop(byId.get(link.to)!.parent ?? '', at, link.to, link);
    }

    // A direct link between stations that a line already joins adds nothing to the route.
    let shortcuts = 0;
    for (const level of hops.values()) {
      const next = new Map<string, Hop[]>();
      level.forEach(h => next.set(h.s, [...next.get(h.s) ?? [], h]));
      const reach = new Map<string, Set<string>>();
      const reachable = (from: string): Set<string> => {
        if (!reach.has(from)) {
          reach.set(from, new Set());
          reach.set(from, new Set((next.get(from) ?? []).flatMap(h => [h.t, ...reachable(h.t)])));
        }
        return reach.get(from)!;
      };
      for (const [key, hop] of [...level]) {
        hop.direct = next.get(hop.s)!.some(h => h.t !== hop.t && reachable(h.t).has(hop.t));
        if (hop.direct && !state.shortcuts) {
          level.delete(key);
          shortcuts++;
        }
      }
    }

    // Lines: routes from a first to a last station until every stretch is on one.
    const track = [...hops.values()].flatMap(level => [...level.values()]).filter(h => !h.direct);
    const leavingFrom = new Map<string, Hop[]>();
    track.forEach(h => leavingFrom.set(h.from, [...leavingFrom.get(h.from) ?? [], h]));
    const starts = [...leavingFrom.keys()].filter(id => !track.some(h => h.to === id));
    const routes: Hop[][] = [];
    const uncovered = new Set(track);
    while (uncovered.size > 0 && routes.length < COLORS.length) {
      const best = new Map<string, { score: number; hops: Hop[] }>();
      const from = (id: string): { score: number; hops: Hop[] } => {
        if (!best.has(id)) {
          best.set(id, { score: 0, hops: [] });
          for (const h of leavingFrom.get(id) ?? []) {
            const rest = from(h.to);
            const score = rest.score + (uncovered.has(h) ? 1000 : 0) + 1;
            if (score > best.get(id)!.score) {
              best.set(id, { score, hops: [h, ...rest.hops] });
            }
          }
        }
        return best.get(id)!;
      };
      const route = starts.map(from).reduce((a, b) => b.score > a.score ? b : a).hops;
      if (!route.some(h => uncovered.has(h))) {
        break;
      }
      route.forEach(h => { uncovered.delete(h); h.lines.push(routes.length); });
      routes.push(route);
    }
    const stopsOf = (i: number) => new Set(routes[i].flatMap(h => [h.from, h.to]).filter(id => byId.has(id)));
    const calls = new Map<string, number[]>(stations.map(n => [n.id, routes.map((_, i) => i).filter(i => stopsOf(i).has(n.id))]));
    const passes = (i: number, block: string) => [...stopsOf(i)].some(id => id.startsWith(`${block}/`));
    const telling = routes.map((_, i) => {
      // A line is named after what sets it apart: a sub-workflow only it visits, or else a station only it calls at.
      const boxes = steps.filter(n => isOpen(n) && passes(i, n.id) && !routes.some((__, other) => other !== i && passes(other, n.id)));
      const own = [...boxes, ...stations.filter(n => calls.get(n.id)!.join() === String(i))];
      return ['workflow', 'service', 'tool', 'expression'].map(kind => own.find(n => n.kind === kind)).find(Boolean);
    });
    const lines: MetroLine[] = routes.map((route, i) => {
      const n = telling[i];
      const [start, end] = [route[0].from, route[route.length - 1].to].map(id => byId.get(id)?.label ?? '');
      const shared = n?.parent && telling.some((other, j) => j !== i && other?.label === n.label);
      const name = n ? (shared ? `${byId.get(n.parent!)!.label}: ${n.label}` : n.label) : `${start} → ${end}`;
      return { name: routes.length === 1 ? 'Main line' : name, color: COLORS[i], stops: [...stopsOf(i)] };
    });
    const half = Math.max(0, routes.length - 1) / 2 * PITCH;

    // Files: each workflow input waits at the first station that needs it, each output leaves from the step that writes it.
    const needs = new Map<string, Set<string>>();
    links.forEach(l => needs.set(l.to, (needs.get(l.to) ?? new Set()).add(l.from)));
    const upstream = (id: string, seen = new Set<string>()): Set<string> => {
      needs.get(id)?.forEach(n => { if (!seen.has(n)) { seen.add(n); upstream(n, seen); } });
      return seen;
    };
    const before = new Map(stations.map(n => [n.id, upstream(n.id)]));
    const files = (station: ViewerNode, kind: 'input' | 'output') => {
      if (kind === 'output') {
        return links.filter(l => l.from === station.id && byId.get(l.to)!.kind === 'output').map(l => byId.get(l.to)!);
      }
      return links.filter(l => l.to === station.id && byId.get(l.from)!.kind === 'input' && kit.isData(byId.get(l.from)!.type))
        .filter(l => !links.some(o => o.from === l.from && before.get(station.id)!.has(o.to))).map(l => byId.get(l.from)!);
    };
    const combined: ViewerNode[] = [];
    const stack = (station: ViewerNode, kind: 'input' | 'output') => {
      const members = files(station, kind);
      if (members.length < 2) {
        return members[0];
      }
      const card: ViewerNode = {
        id: `${kind}:*${station.id}`, kind, name: '', label: `${members.length} ${kind}s`, path: '', type: members[0].type, inputs: [], outputs: [], features: [], notes: [], members,
      };
      combined.push(card);
      return card;
    };
    const depots = new Map(stations.map(n => [n.id, { input: stack(n, 'input'), output: stack(n, 'output') }]));
    const sizeText = (bytes: number) => {
      const [unit, size] = bytes >= 1024 ** 3 ? ['GB', 1024 ** 3] : bytes >= 1024 ** 2 ? ['MB', 1024 ** 2] : bytes >= 1024 ? ['KB', 1024] : ['B', 1];
      const value = bytes / (size as number);
      return `${value.toFixed(unit === 'GB' && value < 100 ? 1 : 0)} ${unit}`;
    };
    /** How many files a run had for a card, unless it is as many as the card says, and their size when all are known. */
    const filesOf = (card: ViewerNode) => {
      const known = (card.members ?? [card]).map(m => state.files?.[m.id]).filter(f => f !== undefined);
      if (known.length === 0) {
        return '';
      }
      const count = known.reduce((sum, f) => sum + f!.count, 0);
      const bytes = known.every(f => f!.count === 0 || f!.bytes !== undefined) ? known.reduce((sum, f) => sum + (f!.bytes ?? 0), 0) : undefined;
      return count === 0 ? 'none' : [count !== (card.members ?? [card]).length && `${count} ${count === 1 ? 'file' : 'files'}`, bytes !== undefined && sizeText(bytes)].filter(Boolean).join(' · ');
    };
    /** Room for the longer second line below the files. */
    const extra = state.files ? 12 : 0;
    const isFirst = (id: string) => !track.some(h => h.to === id);
    const isLast = (id: string) => !track.some(h => h.from === id);

    const wrap = (label: string, room: number) => {
      if (kit.measure(label, 12.5, true) <= room) {
        return [label];
      }
      // Break at a space or after a dash, as evenly as possible.
      const cuts = [...label.matchAll(/ |(?<=[-_])/g)].map(m => m.index!).filter(i => i > 0);
      const widest = (cut: number) => Math.max(kit.measure(label.slice(0, cut), 12.5, true), kit.measure(label.slice(cut), 12.5, true));
      const cut = cuts.sort((a, b) => widest(a) - widest(b))[0];
      return (cut ? [label.slice(0, cut), label.slice(cut)] : [label]).map(t => kit.clip(t.trim(), room, 12.5, true));
    };
    /** Stations a run did not call at (yet), or that are gone; the tracks to and from them fade. */
    const isOff = (id: string) => ['waiting', 'skipped', 'unknown', 'removed'].includes(state.run?.[id]?.state ?? '');
    const noteOf = (n: ViewerNode) => state.run ? state.run[n.id]?.note ?? '' : [n.scatter && 'per item', n.when && 'conditional'].filter(Boolean).join(' · ');
    const textOf = (n: ViewerNode) => {
      const text = wrap(n.label, state.vertical ? 170 : 128);
      const note = noteOf(n);
      const width = Math.max(...text.map(t => kit.measure(t, 12.5, true)), note ? kit.measure(note, 10.5) : 0);
      return { text, note, width, height: text.length * 15 + (note ? 13 : 0) };
    };

    const blank = { before: 0, after: 0, up: 0, down: 0, col: 0, track: 0, a: 0, c: 0 };
    const sizeOf = (n: ViewerNode): Item => {
      const item = { ...blank, id: n.id };
      const { width, height } = textOf(n);
      const { input, output } = depots.get(n.id)!;
      const aside = (input && !isFirst(n.id)) || (output && !isLast(n.id));
      const both = input && !isFirst(n.id) && output && !isLast(n.id);
      if (state.vertical) {
        const reach = Math.max(height / 2, both ? 34 : 14) + 8;
        item.before = reach + (input && isFirst(n.id) ? 44 : 0);
        item.after = reach + (output && isLast(n.id) ? 44 : 0);
        return { ...item, up: half + (aside ? 142 + extra : 16), down: half + 20 + width };
      }
      const reach = Math.max(width / 2, both ? 82 + 2 * extra : aside ? 44 + extra : 12) + 8;
      return {
        ...item,
        before: Math.max(reach, input && isFirst(n.id) ? 100 + extra : 0),
        after: Math.max(reach, output && isLast(n.id) ? 100 + extra : 0),
        up: half + 16 + height,
        down: half + (aside ? 72 + extra : isFirst(n.id) || isLast(n.id) ? 34 + extra : 14),
      };
    };

    /** Places the stations of one workflow: the longest route straight, every other one on a track beside it. */
    const levels = new Map<string, Level>();
    const arrange = (id: string): Level => {
      const own = [...hops.get(id)!.values()];
      const items: Item[] = steps.filter(n => (n.parent ?? '') === id).map(n => {
        if (!isOpen(n)) {
          return sizeOf(n);
        }
        const inner = arrange(n.id);
        const title = kit.measure(n.label, 13, true) + (noteOf(n) ? kit.measure(noteOf(n), 10.5) + 10 : 0) + 88;
        if (!state.vertical) {
          inner.length = Math.max(inner.length, title);
          inner.items.filter(i => i.id === exit(n.id)).forEach(i => { i.a = inner.length; });
        }
        const box = { ...blank, id: n.id, after: inner.length };
        return state.vertical
          ? { ...box, up: inner.up + 18, down: Math.max(inner.down + 18, title + half + 14) }
          : { ...box, up: inner.up + 46, down: inner.down + 14 };
      });
      const port = (name: string) => own.some(h => h.s === name || h.t === name) && items.push({ ...blank, id: name });
      port(entry(id));
      port(exit(id));
      const item = new Map(items.map(i => [i.id, i]));
      const into = (i: Item) => own.filter(h => h.t === i.id);
      const from = (i: Item) => own.filter(h => h.s === i.id);

      const ranked = new Set<string>();
      const rank = (i: Item): number => {
        if (!ranked.has(i.id)) {
          ranked.add(i.id);
          i.col = Math.max(0, ...into(i).map(h => rank(item.get(h.s)!) + 1));
        }
        return i.col;
      };
      items.forEach(rank);
      const [first, last] = [item.get(entry(id)), item.get(exit(id))];
      // A step that waits for nothing goes right before the step that needs it.
      items.filter(i => i !== first && into(i).length === 0).forEach(i => {
        i.col = Math.max(first ? 1 : 0, from(i).length > 0 ? Math.min(...from(i).map(h => item.get(h.t)!.col)) - 1 : 0);
      });
      if (last) {
        last.col = Math.max(...items.filter(i => i !== last).map(i => i.col)) + 1;
      }

      const taken = new Map<number, [number, number][]>();
      const reserve = (low: number, high: number, near: number[], side = 0) => {
        const wish = near.length > 0 ? near.reduce((sum, t) => sum + t, 0) / near.length : 0;
        const options = Array.from({ length: 2 * items.length + 8 }, (_, i) => i % 2 ? (i + 1) / 2 : -i / 2)
          .filter(t => !(taken.get(t) ?? []).some(([l, h]) => low <= h && high >= l));
        // Stay on the side the line leaves from, so that it does not cross the main one.
        const cost = (t: number) => Math.abs(t - wish) + (t * side < 0 ? 2 : 0);
        const free = options.sort((a, b) => cost(a) - cost(b) || Math.abs(a) - Math.abs(b) || b - a)[0];
        taken.set(free, [...taken.get(free) ?? [], [low, high]]);
        return free;
      };
      const place = new Map<string, { chain: number; at: number; length: number }>();
      for (let chain = 0; place.size < items.length; chain++) {
        const best = new Map<string, { score: number; path: Item[] }>();
        const longest = (i: Item): { score: number; path: Item[] } => {
          if (!best.has(i.id)) {
            const rest = from(i).map(h => item.get(h.t)!).filter(t => !place.has(t.id)).map(longest);
            const tail = rest.reduce((a, b) => b.score > a.score ? b : a, { score: 0, path: [] });
            const weight = byId.has(i.id) ? 1 + steps.filter(n => n.id.startsWith(`${i.id}/`)).length : 1000;
            best.set(i.id, { score: tail.score + weight, path: [i, ...tail.path] });
          }
          return best.get(i.id)!;
        };
        const { path } = items.filter(i => !place.has(i.id)).map(longest).reduce((a, b) => b.score > a.score ? b : a);
        const [head, tail] = [path[0], path[path.length - 1]];
        const [behind, ahead] = [into(head).map(h => item.get(h.s)!), from(tail).map(h => item.get(h.t)!)];
        const row = reserve(
          Math.min(head.col, ...behind.map(i => i.col + 1)), Math.max(tail.col, ...ahead.map(i => i.col - 1)),
          [...behind, ...ahead].filter(i => place.has(i.id)).map(i => i.track),
          behind.filter(i => place.has(i.id)).reduce((sum, i) => sum + i.track, 0));
        path.forEach((i, at) => { i.track = row; place.set(i.id, { chain, at, length: path.length }); });
      }
      // The border is crossed on the middle track, whichever track the line then takes.
      [first, last].forEach(i => { if (i) { i.track = 0; } });
      for (const h of own) {
        const [s, t] = [item.get(h.s)!, item.get(h.t)!];
        const [ps, pt] = [place.get(h.s)!, place.get(h.t)!];
        h.run = ps.chain === pt.chain && pt.at === ps.at + 1 ? (s === first ? t.track : s.track)
          : pt.at === 0 && (pt.chain > ps.chain || ps.at < ps.length - 1) ? t.track
            : ps.at === ps.length - 1 ? s.track
              : t.col - s.col > 1 ? reserve(s.col + 1, t.col - 1, [s.track, t.track]) : t.track;
      }

      // Where lines change track, the gap between two columns is wide enough to bend.
      const bends: { [gap: number]: number } = {};
      const bent = new Set(own.flatMap(h => {
        const [s, t] = [item.get(h.s)!, item.get(h.t)!];
        return [...h.run !== s.track ? [s.col] : [], ...h.run !== t.track ? [t.col - 1] : []];
      }));
      const columns = Math.max(0, ...items.map(i => i.col));
      // A sub-workflow drawn top to bottom keeps room for its title.
      const heading = state.vertical && id ? 38 : 0;
      let a = first ? 0 : 24 + heading;
      for (let col = 0; col <= columns; col++) {
        const here = items.filter(i => i.col === col);
        a += Math.max(0, ...here.map(i => i.before));
        here.forEach(i => { i.a = a; });
        a += Math.max(0, ...here.map(i => i.after)) + (first && col === 0 ? heading : 0);
        bends[col] = a + 4;
        a += col === columns ? (last ? 0 : 24) : bent.has(col) ? BEND + 14 : 10;
      }
      const rows: { [track: number]: number } = {};
      const used = [...new Set([...items.map(i => i.track), ...own.map(h => h.run!)])].sort((x, y) => x - y);
      const depth = (row: number, side: 'up' | 'down') => Math.max(half + 6, ...items.filter(i => i.track === row).map(i => i[side]));
      const zero = used.indexOf(0);
      rows[0] = 0;
      for (let i = zero + 1; i < used.length; i++) {
        rows[used[i]] = rows[used[i - 1]] + depth(used[i - 1], 'down') + TRACK_GAP + depth(used[i], 'up');
      }
      for (let i = zero - 1; i >= 0; i--) {
        rows[used[i]] = rows[used[i + 1]] - depth(used[i + 1], 'up') - TRACK_GAP - depth(used[i], 'down');
      }
      items.forEach(i => { i.c = rows[i.track]; });
      const level = {
        id,
        items,
        hops: own,
        length: a,
        bends,
        rows,
        up: used.length > 0 ? depth(used[0], 'up') - rows[used[0]] : 0,
        down: used.length > 0 ? rows[used[used.length - 1]] + depth(used[used.length - 1], 'down') : 0,
      };
      levels.set(id, level);
      return level;
    };
    const root = arrange('');

    // From positions inside each level to positions on the map.
    const spot = new Map<string, { a: number; c: number; item: Item }>();
    const origin = new Map<string, Point>();
    const settle = (level: Level, a: number, c: number) => {
      origin.set(level.id, [a, c]);
      level.items.forEach(i => {
        spot.set(i.id, { a: a + i.a, c: c + i.c, item: i });
        if (levels.has(i.id) && i.id) {
          settle(levels.get(i.id)!, a + i.a, c + i.c);
        }
      });
    };
    settle(root, 8, root.up + 16);
    const xy = ([a, c]: Point): Point => state.vertical ? [c, a] : [a, c];
    const fixed = (n: number) => Number(n.toFixed(1));

    // Lines that turn towards one side run on that side of the bundle, so that they part without crossing.
    const lean = routes.map((_, i) => {
      const stops = lines[i].stops.map(id => spot.get(id)!.c);
      return stops.reduce((sum, c) => sum + c, 0) / stops.length;
    });
    const order = routes.map((_, i) => i).sort((x, y) => lean[x] - lean[y] || x - y);
    const shift = (line: number) => order.indexOf(line) * PITCH - half;

    /** The same path moved sideways, with every bend keeping its distance. */
    const beside = (points: Point[], by: number): Point[] => points.map((p, i) => {
      const normal = (from: Point, to: Point): Point => {
        const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
        return [-(to[1] - from[1]) / length, (to[0] - from[0]) / length];
      };
      const n1 = normal(points[Math.max(0, i - 1)], points[Math.max(1, i)]);
      const n2 = i < points.length - 1 ? normal(p, points[i + 1]) : n1;
      const scale = by / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [p[0] + (n1[0] + n2[0]) * scale, p[1] + (n1[1] + n2[1]) * scale];
    });
    const smooth = (points: Point[]) => {
      const flat = points.map(xy);
      let path = `M${flat[0].map(fixed).join(' ')}`;
      for (let i = 1; i < flat.length - 1; i++) {
        const [p, q, r] = [flat[i - 1], flat[i], flat[i + 1]];
        const toward = (o: Point) => {
          const length = Math.hypot(o[0] - q[0], o[1] - q[1]) || 1;
          const by = Math.min(16, length / 2) / length;
          return `${fixed(q[0] + (o[0] - q[0]) * by)} ${fixed(q[1] + (o[1] - q[1]) * by)}`;
        };
        path += `L${toward(p)}Q${fixed(q[0])} ${fixed(q[1])} ${toward(r)}`;
      }
      return `${path}L${flat[flat.length - 1].map(fixed).join(' ')}`;
    };

    const drawHop = (level: Level, hop: Hop) => {
      const [oa, oc] = origin.get(level.id)!;
      const [s, t] = [spot.get(hop.s)!, spot.get(hop.t)!];
      const start = s.a + (levels.has(hop.s) ? s.item.after : 0);
      const run = oc + level.rows[hop.run!];
      const points: Point[] = [[start, s.c]];
      // Lines turn by 45 degrees only: straight, diagonal, across, diagonal, straight.
      const turn = (at: number, from: number, to: number) => {
        const corner = Math.min(BEND, Math.abs(to - from)) / 2;
        const [middle, side] = [at + BEND / 2, Math.sign(to - from)];
        points.push([middle - corner, from]);
        if (Math.abs(to - from) > BEND) {
          points.push([middle, from + side * corner], [middle, to - side * corner]);
        }
        points.push([middle + corner, to]);
      };
      if (run !== s.c) {
        turn(oa + level.bends[s.item.col], s.c, run);
      }
      if (run !== t.c) {
        turn(oa + level.bends[t.item.col - 1] + 4, run, t.c);
      }
      points.push([t.a, t.c]);
      const parts = hop.lines.length > 0
        ? hop.lines.map(i => `<path class="line" data-line="${i}" style="stroke:${COLORS[i]}" d="${smooth(beside(points, shift(i)))}"/>`)
        : [`<path class="line other" d="${smooth(points)}"/>`];
      const off = hop.links.every(l => isOff(l.from) || isOff(l.to));
      return `<g class="edge rail${off ? ' off' : ''}" data-links="${kit.escape(JSON.stringify(hop.links.map(l => [l.from, l.to])))}">` +
        `<title>${kit.escape([...new Set(hop.links.flatMap(l => l.names))].join(', '))}</title>${parts.join('')}</g>`;
    };

    const attributes = (n: ViewerNode, classes: string, at: Point) => `<g class="node ${classes}" data-id="${kit.escape(n.id)}"` +
      `${n.members ? ` data-members="${kit.escape(JSON.stringify(n.members.map(m => m.id)))}"` : ''} tabindex="0" role="button" ` +
      `aria-label="${kit.escape(`${n.kind} ${n.label}`)}" transform="translate(${at.map(fixed).join(' ')})">`;
    const drawStation = (n: ViewerNode) => {
      const { a, c } = spot.get(n.id)!;
      const [x, y] = xy([a, c]);
      const offsets = calls.get(n.id)!.map(shift);
      const [low, high] = offsets.length > 0 ? [Math.min(...offsets), Math.max(...offsets)] : [0, 0];
      const radius = n.kind === 'expression' ? 5 : 7.5;
      const pill = (r: number, name: string) => {
        const [w, h] = state.vertical ? [high - low + 2 * r, 2 * r] : [2 * r, high - low + 2 * r];
        return `<rect class="${name}" x="${fixed(state.vertical ? low - r : -r)}" y="${fixed(state.vertical ? -r : low - r)}" width="${fixed(w)}" height="${fixed(h)}" rx="${r}"/>`;
      };
      const { text, note, width: wide, height } = textOf(n);
      const top = state.vertical ? -height / 2 + 11 : low - radius - 8 - height + 12;
      const [tx, anchor] = state.vertical ? [high + radius + 9, 'start'] : [0, 'middle'];
      const words = text.map((t, i) => `<text class="stop" x="${fixed(tx)}" y="${fixed(top + i * 15)}" font-size="12.5" font-weight="600" text-anchor="${anchor}">${kit.escape(t)}</text>`).join('') +
        (note ? `<text class="stop sub" x="${fixed(tx)}" y="${fixed(top + text.length * 15 - 1)}" font-size="10.5" text-anchor="${anchor}">${kit.escape(note)}</text>` : '');

      // Files sit at the ends of a line, or beside it when they join on the way.
      const depot = (card: ViewerNode | undefined, kind: 'input' | 'output', end: boolean, other: boolean) => {
        if (!card) {
          return '';
        }
        const sign = kind === 'input' ? -1 : 1;
        const at: Point = end ? xy([sign * (state.vertical ? 44 : 60), (low + high) / 2])
          : state.vertical ? [low - 40, other ? sign * 17 : 0] : [other ? sign * (38 + extra) : 0, high + 38];
        const span = end ? Math.max(24, high - low + 11) : 24;
        const [w, h] = state.vertical ? [span, 24] : [24, span];
        const tile = `<rect class="main" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="url(#wdk-${kind})"/><g class="tile" transform="translate(-8 -8)">${kit.icon(kit.iconOf(card), 16)}</g>`;
        const label = kit.clip(card.label, state.vertical ? 88 : 80, 10.5);
        const had = filesOf(card);
        const caption = [label, had].filter(Boolean).map((t, i) => {
          const line = i * 12 - (had && state.vertical ? 6 : 0);
          const place = !state.vertical ? `y="${h / 2 + 12 + line}" text-anchor="middle"` : end ? `x="${w / 2 + 6}" y="${4 + line}"` : `x="-18" y="${4 + line}" text-anchor="end"`;
          return `<text class="stop ${i === 0 ? 'sub' : 'sub files'}" ${place} font-size="10.5">${kit.escape(t)}</text>`;
        }).join('');
        // The icon and its text take clicks as one, without a gap between them.
        const reach = Math.max(kit.measure(label, 10.5), had ? kit.measure(had, 10.5) : 0);
        const zone = !state.vertical ? `x="${fixed(-Math.max(reach, w) / 2 - 3)}" y="${-h / 2 - 3}" width="${fixed(Math.max(reach, w) + 6)}" height="${h + (had ? 34 : 22)}"`
          : `x="${fixed(end ? -w / 2 - 3 : -21 - reach)}" y="${-h / 2 - 3}" width="${fixed(reach + (end ? w + 12 : 36))}" height="${h + 6}"`;
        const ids = (card.members ?? [card]).map(m => kind === 'input' ? [m.id, n.id] : [n.id, m.id]);
        const strokes = end && calls.get(n.id)!.length > 0
          ? calls.get(n.id)!.map(i => `<path class="line" data-line="${i}" style="stroke:${COLORS[i]}" d="M${xy([0, shift(i)]).join(' ')}L${xy([sign * (state.vertical ? 44 : 60), shift(i)]).join(' ')}"/>`).join('')
          : `<path class="line other" d="${state.vertical ? `M${low} ${at[1]}H${at[0]}` : `M0 ${high}${other ? `L${at[0]} ${high + 16}` : ''}V${at[1]}`}"/>`;
        return {
          rail: `<g class="edge rail${isOff(n.id) ? ' off' : ''}" data-links="${kit.escape(JSON.stringify(ids))}" transform="translate(${fixed(x)} ${fixed(y)})">${strokes}</g>`,
          card: `${attributes(card, `depot ${kind}`, [x + at[0], y + at[1]])}<title>${kit.escape((card.members ?? [card]).map(m => [m.label, filesOf(m)].filter(Boolean).join(': ')).join('\n'))}</title><rect class="area" ${zone}/>${tile}${caption}</g>`,
        };
      };
      const { input, output } = depots.get(n.id)!;
      const both = Boolean(input && !isFirst(n.id) && output && !isLast(n.id));
      const sides = [depot(input, 'input', isFirst(n.id), both), depot(output, 'output', isLast(n.id), both)].filter(Boolean) as { rail: string; card: string }[];
      const went = state.run?.[n.id]?.state;
      const classes = ['station', n.kind, n.when ? 'maybe' : '', n.scatter ? 'many' : '', went ? `run ${went}` : '', went === 'level' ? `level-${state.run![n.id].level ?? 0}` : ''].filter(Boolean).join(' ');
      const [mx, my] = xy([0, (low + high) / 2]);
      const cross = went === 'failed' ? `<path class="mark" d="M${fixed(mx - 3)} ${fixed(my - 3)}l6 6m0 -6l-6 6"/>` : '';
      const area = state.vertical
        ? `x="${fixed(low - 12)}" y="${fixed(-Math.max(height / 2, 12) - 3)}" width="${fixed(tx + wide - low + 16)}" height="${fixed(Math.max(height, 24) + 6)}"`
        : `x="${fixed(-Math.max(wide / 2, 12) - 3)}" y="${fixed(top - 14)}" width="${fixed(Math.max(wide, 24) + 6)}" height="${fixed(high + radius + 6 - top + 14)}"`;
      return {
        rails: sides.map(s => s.rail).join(''),
        body: `${attributes(n, classes, [x, y])}<title>${kit.escape(n.doc ?? n.label)}</title><rect class="area" ${area}/>${n.scatter ? pill(radius + 4, 'ring') : ''}${pill(radius, 'main')}${cross}${words}</g>${sides.map(s => s.card).join('')}`,
      };
    };

    const drawBlock = (n: ViewerNode) => {
      const { a, c, item: i } = spot.get(n.id)!;
      const [[x0, y0], [x1, y1]] = [xy([a, c - i.up]), xy([a + i.after, c + i.down])];
      const [w, h] = [x1 - x0, y1 - y0];
      const note = noteOf(n);
      // Top to bottom, the title stands beside the lines that enter from above.
      const left = state.vertical ? i.up + half + 2 : 0;
      const name = kit.clip(n.label, w - left - 80, 13, true);
      return {
        frame: `${attributes(n, `group ${n.kind}${n.when ? ' maybe' : ''}`, [x0, y0])}<title>${kit.escape(n.doc ?? n.label)}</title><rect class="card main" width="${fixed(w)}" height="${fixed(h)}" rx="14"/></g>`,
        title: `<g class="title" data-id="${kit.escape(n.id)}" transform="translate(${fixed(x0)} ${fixed(y0)})">` +
          `<rect x="${fixed(left + 12)}" y="11" width="22" height="22" rx="5" fill="url(#wdk-${n.kind})"/><g class="tile" transform="translate(${fixed(left + 15.5)} 14.5)">${kit.icon(kit.iconOf(n), 15)}</g>` +
          `<text x="${fixed(left + 42)}" y="27" font-size="13" font-weight="600">${kit.escape(name)}</text>` +
          (note ? `<text class="sub" x="${fixed(left + 50 + kit.measure(name, 13, true))}" y="27" font-size="10.5">${kit.escape(note)}</text>` : '') +
          `<g class="toggle" data-toggle="${kit.escape(n.id)}" transform="translate(${fixed(w - 32)} 12)"><rect width="20" height="20" rx="6"/><g transform="translate(4 4)">${kit.icon('minus', 12)}</g></g></g>`,
      };
    };

    const [width, height] = xy([root.length + 16, root.up + root.down + 32]);
    const blocks = steps.filter(isOpen).map(drawBlock);
    const stops = stations.map(drawStation);
    return {
      width: Math.ceil(width),
      height: Math.ceil(height),
      combined,
      links,
      lines,
      shortcuts,
      body: blocks.map(b => b.frame).join('') + stops.map(s => s.rails).join('') +
        [...levels.values()].flatMap(level => level.hops.map(h => drawHop(level, h))).join('') +
        blocks.map(b => b.title).join('') + stops.map(s => s.body).join(''),
    };
  };
  return { draw };
}
