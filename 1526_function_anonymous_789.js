bHA => {
  Object.defineProperty(bHA, "__esModule", {
    value: true
  });
  bHA.ChecksumStream = undefined;
  var hX9 = An();
  var gX9 = X1("stream");
  class vHA extends gX9.Duplex {
    constructor({
      expectedChecksum: A,
      checksum: B,
      source: Q,
      checksumSourceLocation: Z,
      base64Encoder: G
    }) {
      super();
      if (typeof Q.pipe === "function") {
        this.source = Q;
      } else {
        throw new Error(`@smithy/util-stream: unsupported source type ${Q?.constructor?.name ?? Q} in ChecksumStream.`);
      }
      this.base64Encoder = G ?? hX9.toBase64;
      this.expectedChecksum = A;
      this.checksum = B;
      this.checksumSourceLocation = Z;
      this.source.pipe(this);
    }
    _read(A) {}
    _write(A, B, Q) {
      try {
        this.checksum.update(A);
        this.push(A);
      } catch (Z) {
        return Q(Z);
      }
      return Q();
    }
    async _final(A) {
      try {
        let B = await this.checksum.digest();
        let Q = this.base64Encoder(B);
        if (this.expectedChecksum !== Q) {
          return A(new Error(`Checksum mismatch: expected "${this.expectedChecksum}" but received "${Q}" in response header "${this.checksumSourceLocation}".`));
        }
      } catch (B) {
        return A(B);
      }
      this.push(null);
      return A();
    }
  }
  bHA.ChecksumStream = vHA;
}