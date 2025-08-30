class cx0 {
  constructor(A, B) {
    let {
      escapeName: Q
    } = this.constructor;
    let Z = P0.isString(B);
    let G = `Content-Disposition: form-data; name="${Q(A)}"${!Z && B.name ? `; filename="${Q(B.name)}"` : ""}${yj}`;
    if (Z) {
      B = E21.encode(String(B).replace(/\r?\n|\r\n?/g, yj));
    } else {
      G += `Content-Type: ${B.type || "application/octet-stream"}${yj}`;
    }
    this.headers = E21.encode(G + yj);
    this.contentLength = Z ? B.byteLength : B.size;
    this.size = this.headers.byteLength + this.contentLength + oQQ;
    this.name = A;
    this.value = B;
  }
  async *encode() {
    yield this.headers;
    let {
      value: A
    } = this;
    if (P0.isTypedArray(A)) {
      yield A;
    } else {
      yield* TX1(A);
    }
    yield rQQ;
  }
  static escapeName(A) {
    return String(A).replace(/[\r\n"]/g, B => ({
      "\r": "%0D",
      "\n": "%0A",
      "\"": "%22"
    })[B]);
  }
}