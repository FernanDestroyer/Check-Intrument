import test from 'node:test';
import assert from 'node:assert/strict';
import { createCaptureSession } from '../src/features/capture/capture.js';

const makeTrack = () => ({ stopCount: 0, stop() { this.stopCount += 1; } });

 test('stops a stream that resolves after the capture session is disposed', async () => {
  let resolveRequest;
  const track = makeTrack();
  const session = createCaptureSession({
    getUserMedia: () => new Promise((resolve) => { resolveRequest = resolve; }),
    onChange() {},
  });
  const pending = session.startCamera();
  session.dispose();
  resolveRequest({ getTracks: () => [track] });
  await pending;
  assert.equal(track.stopCount, 1);
});

test('stops a stream that resolves after a mode-change clear', async () => {
  let resolveRequest;
  const track = makeTrack();
  const session = createCaptureSession({
    getUserMedia: () => new Promise((resolve) => { resolveRequest = resolve; }),
    onChange() {},
  });
  const pending = session.startCamera();
  session.clear();
  resolveRequest({ getTracks: () => [track] });
  assert.equal(await pending, false);
  assert.equal(track.stopCount, 1);
});

test('releases tracks and preview URLs when a session is cleared', async () => {
  const track = makeTrack();
  const revoked = [];
  const session = createCaptureSession({
    getUserMedia: async () => ({ getTracks: () => [track] }),
    createObjectURL: () => 'blob:preview',
    revokeObjectURL: (url) => revoked.push(url),
    onChange() {},
  });
  await session.startCamera();
  session.showFile({ name: 'frame.png', type: 'image/png' });
  session.clear();
  assert.equal(track.stopCount, 1);
  assert.deepEqual(revoked, ['blob:preview']);
});

test('stops microphone tracks and exposes a playable local recording on stop', async () => {
  const track = makeTrack();
  const changes = [];
  let recorder;
  class FakeRecorder {
    constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; recorder = this; }
    start() { this.state = 'recording'; }
    stop() {
      this.state = 'inactive';
      this.ondataavailable({ data: new Blob(['clip'], { type: 'audio/webm' }) });
      this.onstop();
    }
  }
  const session = createCaptureSession({
    getUserMedia: async () => ({ getTracks: () => [track] }),
    MediaRecorderCtor: FakeRecorder,
    createObjectURL: () => 'blob:recording',
    onChange: (change) => changes.push(change),
  });
  assert.equal(await session.startRecording(), true);
  assert.equal(session.stopRecording(), true);
  assert.equal(track.stopCount, 1);
  assert.deepEqual(changes.find((change) => change.type === 'preview').value, {
    url: 'blob:recording', name: 'recording.webm', kind: 'audio',
  });
  assert.equal(recorder.state, 'inactive');
});

test('does not create a preview when a recorder fails', async () => {
  const track = makeTrack();
  const changes = [];
  class FailingRecorder {
    constructor() { this.state = 'inactive'; }
    start() { throw new Error('unsupported codec'); }
  }
  const session = createCaptureSession({
    getUserMedia: async () => ({ getTracks: () => [track] }),
    MediaRecorderCtor: FailingRecorder,
    onChange: (change) => changes.push(change),
  });
  assert.equal(await session.startRecording(), false);
  assert.equal(track.stopCount, 1);
  assert.equal(changes.at(-1).type, 'error');
  assert.equal(changes.at(-1).value, 'recorder-failed');
});

test('a delayed camera frame cannot replace a file chosen after capture began', () => {
  const changes = [];
  const session = createCaptureSession({
    createObjectURL: (blob) => `blob:${blob.name || 'frame'}`,
    onChange: (change) => changes.push(change),
  });
  const captureGeneration = session.getGeneration();
  session.showFile({ name: 'chosen.png', type: 'image/png' }, 'image');
  assert.equal(session.showBlob(new Blob(['old frame']), 'camera-frame.png', 'image', captureGeneration), false);
  assert.equal(changes.filter((change) => change.type === 'preview').at(-1).value.name, 'chosen.png');
});

test('delayed camera frames are ignored after clear, mode change, and unmount', () => {
  for (const invalidate of [(session) => session.clear(), (session) => session.clear(), (session) => session.dispose()]) {
    const changes = [];
    const session = createCaptureSession({
      createObjectURL: () => 'blob:stale-frame',
      onChange: (change) => changes.push(change),
    });
    const captureGeneration = session.getGeneration();
    invalidate(session);
    assert.equal(session.showBlob(new Blob(['old frame']), 'camera-frame.png', 'image', captureGeneration), false);
    assert.equal(changes.some((change) => change.type === 'preview'), false);
  }
});

test('queued recorder callbacks after an error cannot publish a partial recording', async () => {
  const changes = [];
  let recorder;
  class QueuedRecorder {
    constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; recorder = this; }
    start() { this.state = 'recording'; }
    stop() { this.state = 'inactive'; }
  }
  const session = createCaptureSession({
    getUserMedia: async () => ({ getTracks: () => [] }),
    MediaRecorderCtor: QueuedRecorder,
    createObjectURL: () => 'blob:partial',
    onChange: (change) => changes.push(change),
  });
  assert.equal(await session.startRecording(), true);
  const queuedData = recorder.ondataavailable;
  const queuedStop = recorder.onstop;
  recorder.state = 'inactive';
  recorder.onerror(new Error('recorder error'));
  queuedData({ data: new Blob(['partial'], { type: 'audio/webm' }) });
  queuedStop();
  assert.equal(changes.at(-1).type, 'error');
  assert.equal(changes.at(-1).value, 'recorder-failed');
  assert.equal(changes.some((change) => change.type === 'preview'), false);
});
