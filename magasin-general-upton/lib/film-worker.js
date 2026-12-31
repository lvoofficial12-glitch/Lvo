// Décode le film une seule fois (WebCodecs) et renvoie chaque image, comme dans le skill walk-in.
importScripts('mp4box.all.min.js');
onmessage = async e => {
  const { url, cw, ch } = e.data;
  try {
    if (!('VideoDecoder' in self)) throw 'VideoDecoder absent';
    const rep = await fetch(url); if (!rep.ok) throw 'film ' + rep.status;
    const buf = await rep.arrayBuffer(); buf.fileStart = 0;
    const mp4 = MP4Box.createFile(), samples = []; let track = null;
    mp4.onReady = i => { track = i.videoTracks[0]; mp4.setExtractionOptions(track.id, null, { nbSamples: 1e5 }); mp4.start(); };
    mp4.onSamples = (id, u, s) => { for (const x of s) samples.push(x); };
    mp4.appendBuffer(buf); mp4.flush();
    const box = mp4.getTrackById(track.id).mdia.minf.stbl.stsd.entries[0].avcC;
    const ds = new DataStream(undefined, 0, DataStream.BIG_ENDIAN); box.write(ds);
    const desc = new Uint8Array(ds.buffer, 8);
    const ordre = samples.map(s => s.cts).sort((a, b) => a - b), rang = new Map(ordre.map((c, i) => [Math.round(c * 1e6 / samples[0].timescale), i]));
    postMessage({ count: samples.length });
    const oc = new OffscreenCanvas(cw, ch), x = oc.getContext('2d'); let file = Promise.resolve(), attente = 0;
    const dec = new VideoDecoder({
      output: f => {
        const i = rang.get(f.timestamp) ?? Math.round(f.timestamp / 1e6 * 30);
        x.drawImage(f, 0, 0, cw, ch); f.close(); attente++;
        file = Promise.all([file, oc.convertToBlob({ type: 'image/jpeg', quality: .84 }).then(blob => { attente--; postMessage({ i, blob }); })]);
      },
      error: err => postMessage({ err: String(err) })
    });
    dec.configure({ codec: track.codec, codedWidth: track.video.width, codedHeight: track.video.height, description: desc });
    for (const s of samples) {
      while (dec.decodeQueueSize > 12 || attente > 12) await new Promise(r => setTimeout(r, 4));
      dec.decode(new EncodedVideoChunk({ type: s.is_sync ? 'key' : 'delta', timestamp: Math.round(s.cts * 1e6 / s.timescale), data: s.data }));
    }
    await dec.flush(); await file; dec.close(); postMessage({ done: true });
  } catch (err) { postMessage({ err: String(err) }); }
};
