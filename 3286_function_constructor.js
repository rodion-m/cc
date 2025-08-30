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