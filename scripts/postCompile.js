const { promisify } = require('util');
const { access, copyFile, rm } = require('fs/promises');
const { join } = require('path');
const { exec: _exec } = require('child_process');

const exec = promisify(_exec);

const copyEnv = async (os) => {
  const src = join(__dirname, '../electron/.env');
  const dest = join(__dirname, '../build/.env');

  try {
    await access(src);
  } catch {
    console.warn('No electron/.env file found, skipping environment file copy');
    return;
  }

  if (os === 'darwin') {
    await exec(`chflags nohidden ${src}`);
  }

  await copyFile(src, dest);
};

const removeTemp = async () => {
  const temp = join(__dirname, '../ts-temp');
  await rm(temp, { recursive: true, force: true });
};

const runPostCompilation = async () => {
  const os = process.platform;

  await copyEnv(os);
  await removeTemp();
};

runPostCompilation();
