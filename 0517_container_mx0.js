class mx0 extends pQQ.Transform {
  constructor(A) {
    A = P0.toFlatObject(A, {
      maxRate: 0,
      chunkSize: 65536,
      minChunkSize: 100,
      timeWindow: 500,
      ticksRate: 2,
      samplesCount: 15
    }, null, (Q, Z) => {
      return !P0.isUndefined(Z[Q]);
    });
    super({
      readableHighWaterMark: A.chunkSize
    });
    let B = this[im1] = {
      timeWindow: A.timeWindow,
      chunkSize: A.chunkSize,
      maxRate: A.maxRate,
      minChunkSize: A.minChunkSize,
      bytesSeen: 0,
      isCaptured: false,
      notifiedBytesLoaded: 0,
      ts: Date.now(),
      bytes: 0,
      onReadCallback: null
    };
    this.on("newListener", Q => {
      if (Q === "progress") {
        if (!B.isCaptured) {
          B.isCaptured = true;
        }
      }
    });
  }
  _read(A) {
    let B = this[im1];
    if (B.onReadCallback) {
      B.onReadCallback();
    }
    return super._read(A);
  }
  _transform(A, B, Q) {
    let Z = this[im1];
    let G = Z.maxRate;
    let Y = this.readableHighWaterMark;
    let I = Z.timeWindow;
    let W = 1000 / I;
    let J = G / W;
    let X = Z.minChunkSize !== false ? Math.max(Z.minChunkSize, J * 0.01) : 0;
    let F = (K, H) => {
      let z = Buffer.byteLength(K);
      Z.bytesSeen += z;
      Z.bytes += z;
      if (Z.isCaptured) {
        this.emit("progress", Z.bytesSeen);
      }
      if (this.push(K)) {
        process.nextTick(H);
      } else {
        Z.onReadCallback = () => {
          Z.onReadCallback = null;
          process.nextTick(H);
        };
      }
    };
    let V = (K, H) => {
      let z = Buffer.byteLength(K);
      let D = null;
      let C = Y;
      let w;
      let L = 0;
      if (G) {
        let N = Date.now();
        if (!Z.ts || (L = N - Z.ts) >= I) {
          Z.ts = N;
          w = J - Z.bytes;
          Z.bytes = w < 0 ? -w : 0;
          L = 0;
        }
        w = J - Z.bytes;
      }
      if (G) {
        if (w <= 0) {
          return setTimeout(() => {
            H(null, K);
          }, I - L);
        }
        if (w < C) {
          C = w;
        }
      }
      if (C && z > C && z - C > X) {
        D = K.subarray(C);
        K = K.subarray(0, C);
      }
      F(K, D ? () => {
        process.nextTick(H, null, D);
      } : H);
    };
    V(A, function K(H, z) {
      if (H) {
        return Q(H);
      }
      if (z) {
        V(z, K);
      } else {
        Q(null);
      }
    });
  }
}