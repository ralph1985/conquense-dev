import { execFile } from 'node:child_process';
import { realpath, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const checkoutKey = 'conquense.newsworkercheckout';
const checkoutError = 'El worker necesita un clon independiente marcado para noticias. Consulta la configuración del worker editorial en README.md.';

export async function assertDedicatedCheckout(root) {
  const checkout = await realpath(root);
  const marker = await stat(join(checkout, '.git')).catch((error) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  // A linked worktree shares its branches and local config with the development checkout.
  if (!marker?.isDirectory() || await realpath(join(checkout, '.git')) !== join(checkout, '.git')) {
    throw new Error(checkoutError);
  }

  const opts = { cwd: checkout };
  const gitDir = (await exec('git', ['rev-parse', '--absolute-git-dir'], opts)).stdout.trim();
  const commonDir = (await exec('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], opts)).stdout.trim();
  const top = (await exec('git', ['rev-parse', '--show-toplevel'], opts)).stdout.trim();
  const configuredRoot = await exec('git', ['config', '--local', '--get', checkoutKey], opts)
    .then(({ stdout }) => stdout.trimEnd())
    .catch((error) => {
      if (error.code === 1) return null;
      throw error;
    });
  if (top !== checkout || gitDir !== join(checkout, '.git') || commonDir !== gitDir || configuredRoot !== checkout) {
    throw new Error(checkoutError);
  }
}

export async function synchronizeBaseBranch(git, baseBranch) {
  const current = (await git(['branch', '--show-current'])).stdout.trim();
  const status = (await git(['status', '--porcelain'])).stdout.trim();
  if (status) throw new Error('El árbol de trabajo no está limpio; no se puede publicar automáticamente.');
  if (current !== baseBranch) throw new Error(`El worker debe partir de ${baseBranch}; rama actual: ${current || 'detached'}.`);

  await git(['fetch', 'origin', baseBranch]);
  const upstream = `origin/${baseBranch}`;
  const [ahead, behind] = (await git(['rev-list', '--left-right', '--count', `${baseBranch}...${upstream}`]))
    .stdout.trim().split(/\s+/).map(Number);
  if (ahead > 0) throw new Error(`${baseBranch} contiene commits locales; el worker no los modificará.`);
  if (behind > 0) await git(['merge', '--ff-only', upstream]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    await assertDedicatedCheckout(fileURLToPath(new URL('../', import.meta.url)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
