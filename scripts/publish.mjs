import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = process.cwd();
const distDir = resolve(root, 'dist');
const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
const workDir = mkdtempSync(join(tmpdir(), 'gh-pages-deploy-'));

try {
  execSync(`git clone --depth 1 --branch master "${remoteUrl}" "${workDir}"`, { stdio: 'inherit' });
  execSync('git rm -rf .', { cwd: workDir, stdio: 'inherit' });
  cpSync(distDir, workDir, { recursive: true });
  execSync('git add -A', { cwd: workDir, stdio: 'inherit' });
  const status = execSync('git status --porcelain', { cwd: workDir, encoding: 'utf8' }).trim();
  if (!status) {
    console.log('No changes to publish on master.');
    process.exit(0);
  }
  const msg = `Publish static site (${new Date().toISOString().slice(0, 10)})`;
  execSync(`git commit -m "${msg}"`, { cwd: workDir, stdio: 'inherit' });
  execSync('git push origin master', { cwd: workDir, stdio: 'inherit' });
  console.log('Published dist/ to origin/master successfully.');
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
