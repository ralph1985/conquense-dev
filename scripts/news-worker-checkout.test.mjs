import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { assertDedicatedCheckout, synchronizeBaseBranch } from './news-worker-checkout.mjs';

const run = promisify(execFile);

async function fixture(t) {
  const temp = await realpath(await mkdtemp(join(tmpdir(), 'news-worker-')));
  t.after(() => rm(temp, { force: true, recursive: true }));

  const gitAt = (cwd) => (args) => run('git', args, { cwd, env: {
    ...process.env,
    GIT_AUTHOR_NAME: 'Worker test',
    GIT_AUTHOR_EMAIL: 'worker@example.com',
    GIT_COMMITTER_NAME: 'Worker test',
    GIT_COMMITTER_EMAIL: 'worker@example.com',
  } });
  const remote = join(temp, 'remote.git');
  const source = join(temp, 'development');
  const root = join(temp, 'editorial clone');
  await gitAt(temp)(['init', '--bare', '--initial-branch=main', remote]);
  await gitAt(temp)(['clone', remote, source]);
  const dev = gitAt(source);
  await dev(['commit', '--allow-empty', '-m', 'initial']);
  await dev(['push', 'origin', 'main']);
  await gitAt(temp)(['clone', remote, root]);

  const git = gitAt(root);
  return { root, git, source, dev };
}

async function commitId(git) {
  return (await git(['rev-parse', 'HEAD'])).stdout.trim();
}

test('solo permite el clon cuya ruta se ha marcado; rechaza un worktree vinculado', async (t) => {
  const { root, git, source, dev } = await fixture(t);
  await assert.rejects(assertDedicatedCheckout(source), /clon independiente/);
  await git(['config', '--local', 'conquense.newsworkercheckout', source]);
  await assert.rejects(assertDedicatedCheckout(root), /clon independiente/);
  await git(['config', '--local', 'conquense.newsworkercheckout', root]);
  await assertDedicatedCheckout(root);

  const linked = join(root, '..', 'linked');
  await git(['worktree', 'add', '-b', 'worker-test', linked]);
  await git(['config', '--local', 'conquense.newsworkercheckout', linked]);
  await assert.rejects(assertDedicatedCheckout(linked), /clon independiente/);
  assert.notEqual(root, source);
  assert.equal(await commitId(dev), await commitId(git));
});

test('el comando del instalador falla antes de permitir un checkout sin marca', async (t) => {
  const { root, git } = await fixture(t);
  const scripts = join(root, 'scripts');
  const check = join(scripts, 'news-worker-checkout.mjs');
  await mkdir(scripts);
  await copyFile(new URL('./news-worker-checkout.mjs', import.meta.url), check);
  const runCheck = () => run(process.execPath, [check], { cwd: root });
  await assert.rejects(runCheck(), { stderr: /clon independiente/ });
  await git(['config', '--local', 'conquense.newsworkercheckout', root]);
  await runCheck();
});

test('la rama base atrasada avanza y el checkout de desarrollo no cambia', async (t) => {
  const { root, git, source, dev } = await fixture(t);
  await git(['config', '--local', 'conquense.newsworkercheckout', root]);
  await assertDedicatedCheckout(root);
  await dev(['commit', '--allow-empty', '-m', 'upstream change']);
  await dev(['push', 'origin', 'main']);
  await writeFile(join(source, 'local-work.txt'), 'no se toca');
  const devStatusBefore = (await dev(['status', '--porcelain'])).stdout;
  const previous = await commitId(git);
  await synchronizeBaseBranch(git, 'main');
  assert.notEqual(await commitId(git), previous);
  assert.equal(await commitId(git), await commitId(dev));
  assert.equal((await dev(['status', '--porcelain'])).stdout, devStatusBefore);
});

test('no descarta commits locales de main, incluso cuando también cambió origin', async (t) => {
  const { git, dev } = await fixture(t);
  await git(['commit', '--allow-empty', '-m', 'local change']);
  const previous = await commitId(git);
  await assert.rejects(synchronizeBaseBranch(git, 'main'), /contiene commits locales/);
  await dev(['commit', '--allow-empty', '-m', 'upstream change']);
  await dev(['push', 'origin', 'main']);
  await assert.rejects(synchronizeBaseBranch(git, 'main'), /contiene commits locales/);
  assert.equal(await commitId(git), previous);
});

test('se niega a cambiar una rama distinta o un árbol de trabajo sucio', async (t) => {
  const { root, git } = await fixture(t);
  await git(['switch', '-c', 'other']);
  const previous = await commitId(git);
  await assert.rejects(synchronizeBaseBranch(git, 'main'), /debe partir de main/);
  assert.equal((await git(['branch', '--show-current'])).stdout.trim(), 'other');
  await git(['switch', 'main']);
  await writeFile(join(root, 'keep.txt'), 'no se toca');
  await assert.rejects(synchronizeBaseBranch(git, 'main'), /no está limpio/);
  assert.equal(await commitId(git), previous);
  assert.equal((await git(['status', '--porcelain'])).stdout.trim(), '?? keep.txt');
});
