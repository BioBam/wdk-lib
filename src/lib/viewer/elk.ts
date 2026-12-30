import * as fs from 'fs';

/**
 * The ELK layout engine (https://eclipse.dev/elk, EPL-2.0) as published in elkjs.
 * The same script lays out the diagrams here and inside the generated page.
 */
let source: string | undefined;

export function elkSource(): string {
  source = source ?? fs.readFileSync(require.resolve('elkjs/lib/elk-worker.min.js'), 'utf8');
  return source;
}

/** Runs the script the way a browser page would, and returns its worker class. */
export function loadElk(): any {
  return new Function(`var module = { exports: {} }, exports = module.exports, document = {};\n${elkSource()}\nreturn module.exports.Worker || module.exports;`)();
}
