import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

const environment = { ...process.env };

delete environment.ELECTRON_RUN_AS_NODE;

const child = spawn(
  process.execPath,
  [resolve('node_modules', 'cypress', 'bin', 'cypress'), ...process.argv.slice(2)],
  {
    env: environment,
    stdio: 'inherit',
  }
);

child.on('exit', (code) => process.exit(code ?? 1));
