import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const directory = mkdtempSync(join(tmpdir(), 'dom-storage-pack-'));
try {
  execFileSync('npm', ['pack', '--ignore-scripts', '--pack-destination', directory], { stdio: 'pipe' });
  const archives = readdirSync(directory).filter(name => name.endsWith('.tgz'));
  assert.equal(archives.length, 1, 'Expected one package archive');
  const archive = join(directory, archives[0]);
  for (const name of ['README.md', 'README.es.md']) {
    const packed = execFileSync('tar', ['-xOf', archive, `package/${name}`], { encoding: 'utf8' });
    assert.equal(packed, readFileSync(name, 'utf8'), `${name} differs in the package`);
    assert.ok(packed.includes('DOM Storage'), `${name} must describe the package`);
  }
  console.log('Package contains both current READMEs.');
} finally {
  rmSync(directory, { recursive: true, force: true });
}
