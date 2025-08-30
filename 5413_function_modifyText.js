modifyText(A, B = "") {
    let Q = this.offset;
    let Z = A.offset;
    let G = this.text.slice(0, Q) + B + this.text.slice(Z);
    return _5.fromText(G, this.columns, Q + B.normalize("NFC").length);
  }