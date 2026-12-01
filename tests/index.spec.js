import { assert } from 'chai';
import { AudioContext } from 'node-web-audio-api';

describe(`Should work in github ubuntu-latest runner with { sinkId: { type: 'none' } }`, () => {
  // cf.
  it('should not throw', async () => {
    let audioContext;
    assert.doesNotThrow(() => {
      audioContext = new AudioContext({ sinkId: { type: 'none' } });
    });

    const src = audioContext.createOscillator();
    src.connect(audioContext.destination);
    src.start();

    await new Promise(resolve => setTimeout(resolve, 100));
    await audioContext.close();
  });
})