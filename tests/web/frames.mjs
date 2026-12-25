// native/web/video.mjs with stand-ins for the page: frames asked again with another size are
// still one callback per picture.
import assert from 'node:assert';
let callbacks = [];
const element = () => ({style: {}, append() {}, remove() {}, addEventListener() {}, play() {}, pause() {}, load() {},
  removeAttribute() {}, videoWidth: 4, videoHeight: 4, readyState: 4, requestVideoFrameCallback: f => callbacks.push(f)});
globalThis.window = globalThis;
globalThis.document = {createElement: element, body: {append() {}}};
const {setup} = await import('../../native/web/video.mjs');
const posted = [];
setup({emit: (channel, what) => posted.push(`${channel} ${what}`), registerView() {}});
const id = window.eskiuVideo.open('clip.mp4', false, false, false, 1, 1);
for (let i = 0; i < 5; i++) window.eskiuVideo.frames(id, true, 100 + i, 0);
const picture = time => { const now = callbacks; callbacks = []; now.forEach(f => f(0, {mediaTime: time})); };
picture(1);
assert.equal(callbacks.length, 1, 'one callback per picture');
assert.deepEqual(posted, [`video_frame ${id}`]);
window.eskiuVideo.frames(id, false, 0, 0);
picture(2);
assert.equal(callbacks.length, 0, 'none once frames are off');
console.log('PASS video web');
