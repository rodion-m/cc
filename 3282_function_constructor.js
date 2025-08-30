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