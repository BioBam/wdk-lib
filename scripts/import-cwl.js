#!/usr/bin/env node
/*
 * Copies a CWL tool or workflow into one file that CwlStep can use:
 *
 *   node scripts/import-cwl.js <address or file> <copy.cwl>
 *
 * cwltool (pip install cwltool) reads the CWL and brings in all files it
 * refers to. Keep the copy with the workflow's code: the workflow then does not
 * change when the original does, and needs no network to be built.
 */
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const yaml = require('js-yaml');

const [source, target] = process.argv.slice(2);
if (!source || !target) {
  console.error('Usage: node scripts/import-cwl.js <address or file> <copy.cwl>');
  process.exit(2);
}
if (/^https?:.*(github\.com|githubusercontent\.com)\/[^/]+\/[^/]+\/((raw|blob)\/)?(refs\/heads\/)?(main|master|develop|dev)\//.test(source)) {
  console.warn('This address follows a branch. Use one with a commit id to know which version was imported.');
}
let packed;
try {
  packed = execFileSync('cwltool', ['--pack', '--', source.replace(/^(https:\/\/github\.com\/[^/]+\/[^/]+)\/blob\//, '$1/raw/')],
    { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
} catch (error) {
  console.error(error.code === 'ENOENT' ? 'cwltool is not installed: pip install cwltool' : error.stderr);
  process.exit(1);
}
const body = yaml.dump(JSON.parse(packed), { noRefs: true, lineWidth: 160 });
const sum = crypto.createHash('sha256').update(body).digest('hex');
fs.writeFileSync(target, `# Imported from ${source}\n# on ${new Date().toISOString().slice(0, 10)}, sha256 of the lines below: ${sum}\n${body}`);
console.log(`${target}: ${(body.length / 1024).toFixed(1)} KB from ${source}`);
