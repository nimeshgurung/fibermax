import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const webPort = 8199;

export const webOrigin = `http://localhost:${webPort}`;

export const fakeApiOrigin = 'http://api.fibermax.test';

export const webBuildDir = join(tmpdir(), 'fibermax-e2e-web');

export const resultsDir = join(tmpdir(), 'fibermax-e2e-results');
