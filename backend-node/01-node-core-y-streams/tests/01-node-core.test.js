import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  getRuntimeSummary,
  roundTripJsonFile,
} from '../lessons/01_modulos_entorno_y_fs.js';
import {
  JobBus,
  decodeBase64Url,
  encodeBase64Url,
} from '../lessons/02_event_emitter_y_buffers.js';
import {
  filterErrorLogs,
  uppercaseWithWebStreams,
} from '../lessons/03_streams_y_pipeline.js';

describe('01-node-core-y-streams', () => {
  it('lee información del entorno y hace round-trip JSON en directorio temporal', async () => {
    const summary = getRuntimeSummary();
    assert.equal(summary.currentDir, 'lessons');
    assert.ok(summary.cpuCount >= 1);

    const payload = { course: 'node-core', items: [1, 2, 3] };
    assert.deepEqual(await roundTripJsonFile(payload), payload);
  });

  it('emite eventos tipados en JobBus y codifica/decodifica Base64URL', () => {
    const bus = new JobBus();
    const received = [];
    const errors = [];

    bus.on('job:queued', (ev) => received.push(ev.jobName));
    bus.on('error', (err) => errors.push(err.message));

    assert.equal(bus.dispatch('sync-catalog', { id: 1 }), true);
    assert.equal(bus.dispatch('', null), false);

    assert.deepEqual(received, ['sync-catalog']);
    assert.equal(errors.length, 1);

    const original = 'Español + símbolo + / = test';
    const b64 = encodeBase64Url(original);
    assert.ok(!b64.includes('+') && !b64.includes('/') && !b64.includes('='));
    assert.equal(decodeBase64Url(b64), original);
  });

  it('procesa streams con pipeline y Web Streams API', async () => {
    const errors = await filterErrorLogs([
      'INFO: ok',
      'ERROR: disk full',
      'ERROR: socket closed',
    ]);
    assert.deepEqual(errors, ['DISK FULL', 'SOCKET CLOSED']);

    const upper = await uppercaseWithWebStreams(['a', 'b', 'c']);
    assert.deepEqual(upper, ['A', 'B', 'C']);
  });
});
