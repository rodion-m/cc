BzA => {
  Object.defineProperty(BzA, "__esModule", {
    value: true
  });
  BzA.createBufferedReadable = undefined;
  BzA.createBufferedReadableStream = tHA;
  BzA.merge = eHA;
  BzA.flush = yD1;
  BzA.sizeOf = Bn;
  BzA.modeOf = AzA;
  var eX9 = io1();
  function tHA(A, B, Q) {
    let Z = A.getReader();
    let G = false;
    let Y = 0;
    let I = ["", new eX9.ByteArrayCollector(X => new Uint8Array(X))];
    let W = -1;
    let J = async X => {
      let {
        value: F,
        done: V
      } = await Z.read();
      let K = F;
      if (V) {
        if (W !== -1) {
          let H = yD1(I, W);
          if (Bn(H) > 0) {
            X.enqueue(H);
          }
        }
        X.close();
      } else {
        let H = AzA(K, false);
        if (W !== H) {
          if (W >= 0) {
            X.enqueue(yD1(I, W));
          }
          W = H;
        }
        if (W === -1) {
          X.enqueue(K);
          return;
        }
        let z = Bn(K);
        Y += z;
        let D = Bn(I[W]);
        if (z >= B && D === 0) {
          X.enqueue(K);
        } else {
          let C = eHA(I, W, K);
          if (!G && Y > B * 2) {
            G = true;
            if (Q !== null && Q !== undefined) {
              Q.warn(`@smithy/util-stream - stream chunk size ${z} is below threshold of ${B}, automatically buffering.`);
            }
          }
          if (C >= B) {
            X.enqueue(yD1(I, W));
          } else {
            await J(X);
          }
        }
      }
    };
    return new ReadableStream({
      pull: J
    });
  }
  BzA.createBufferedReadable = tHA;
  function eHA(A, B, Q) {
    switch (B) {
      case 0:
        A[0] += Q;
        return Bn(A[0]);
      case 1:
      case 2:
        A[B].push(Q);
        return Bn(A[B]);
    }
  }
  function yD1(A, B) {
    switch (B) {
      case 0:
        let Q = A[0];
        A[0] = "";
        return Q;
      case 1:
      case 2:
        return A[B].flush();
    }
    throw new Error(`@smithy/util-stream - invalid index ${B} given to flush()`);
  }
  function Bn(A) {
    return A?.byteLength ?? A?.length ?? 0;
  }
  function AzA(A, B = true) {
    if (B && typeof Buffer !== "undefined" && A instanceof Buffer) {
      return 2;
    }
    if (A instanceof Uint8Array) {
      return 1;
    }
    if (typeof A === "string") {
      return 0;
    }
    return -1;
  }
}