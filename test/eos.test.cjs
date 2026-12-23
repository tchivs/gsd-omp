'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const Eos = require('../src/eos.cjs');

 test('negotiates OMP as a protocol-v1 programmatic CLI', () => {
  const binding = Eos.initialize();
  assert.equal(binding.SDK.PROTOCOL_VERSION, 1);
  assert.equal(binding.negotiation.protocolVersion, 1);
  assert.equal(binding.profile, 'programmatic-cli');
  assert.equal(binding.adapter.kind, 'imperative');
  assert.equal(binding.adapter.runtime, 'omp');
  assert.equal(binding.model.mode, 'passive');
  assert.equal(binding.hooks.bus, 'host');
  assert.equal(binding.axes.stateIO, 'filesystem');
  assert.equal(Object.hasOwn(binding, 'state'), false);
  assert.equal(Eos.initialize(), binding);
  assert.deepEqual(binding.negotiation.warnings, []);
});

 test('declares all nine EoS axes from the OMP host contract', () => {
  assert.deepEqual(Object.keys(Eos.OMP_AXES).sort(), [
    'commandSurface', 'dispatch', 'effortSurface', 'embeddingMode', 'hookBus',
    'modelMode', 'runtime', 'stateIO', 'transport',
  ]);
  assert.equal(Eos.OMP_AXES.commandSurface, 'slash-programmatic');
  assert.equal(Eos.OMP_AXES.transport, 'native-extension');
  assert.equal(Eos.OMP_AXES.runtime, 'bun');
  assert.equal(Eos.OMP_AXES.effortSurface, 'none');
  assert.equal(Eos.OMP_AXES.dispatch.isolation, 'none');
  assert.equal(Eos.OMP_AXES.dispatch.maxConcurrency, 1);
});
