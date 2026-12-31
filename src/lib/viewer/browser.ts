import * as yaml from 'js-yaml';
import { compareWorkflows } from './compare';
import { createMetro } from './metro';
import { readCwl, ViewerModel } from './model';
import { createRenderer } from './render';

/*
 * Entry point for other web pages that want to show a workflow: reads a CWL
 * file and draws its metro map, without the WDK or the ELK layout engine.
 * `scripts/viewer-bundle.js` packs it into one file.
 */

/** What the viewer shows about the workflow in a CWL file (YAML or JSON). */
export function openCwl(text: string): ViewerModel {
  return readCwl(yaml.load(text));
}

export { compareWorkflows };

export const renderer = createRenderer(undefined, createMetro);
