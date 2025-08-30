YzA => {
  Object.defineProperty(YzA, "__esModule", {
    value: true
  });
  YzA.createBufferedReadable = WF9;
  var YF9 = X1("node:stream");
  var GzA = io1();
  var vR = ZzA();
  var IF9 = uy();
  function WF9(A, B, Q) {
    if (IF9.isReadableStream(A)) {
      return vR.createBufferedReadableStream(A, B, Q);
    }
    let Z = new YF9.Readable({
      read() {}
    });
    let G = false;
    let Y = 0;
    let I = ["", new GzA.ByteArrayCollector(J => new Uint8Array(J)), new GzA.ByteArrayCollector(J => Buffer.from(new Uint8Array(J)))];
    let W = -1;
    A.on("data", J => {
      let X = vR.modeOf(J, true);
      if (W !== X) {
        if (W >= 0) {
          Z.push(vR.flush(I, W));
        }
        W = X;
      }
      if (W === -1) {
        Z.push(J);
        return;
      }
      let F = vR.sizeOf(J);
      Y += F;
      let V = vR.sizeOf(I[W]);
      if (F >= B && V === 0) {
        Z.push(J);
      } else {
        let K = vR.merge(I, W, J);
        if (!G && Y > B * 2) {
          G = true;
          if (Q !== null && Q !== undefined) {
            Q.warn(`@smithy/util-stream - stream chunk size ${F} is below threshold of ${B}, automatically buffering.`);
          }
        }
        if (K >= B) {
          Z.push(vR.flush(I, W));
        }
      }
    });
    A.on("end", () => {
      if (W !== -1) {
        let J = vR.flush(I, W);
        if (vR.sizeOf(J) > 0) {
          Z.push(J);
        }
      }
      Z.push(null);
    });
    return Z;
  }
}