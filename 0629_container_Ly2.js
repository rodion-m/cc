class Ly2 {
  constructor() {
    this.event = null;
    this.data = [];
    this.chunks = [];
  }
  decode(A) {
    if (A.endsWith("\r")) {
      A = A.substring(0, A.length - 1);
    }
    if (!A) {
      if (!this.event && !this.data.length) {
        return null;
      }
      let G = {
        event: this.event,
        data: this.data.join(`
`),
        raw: this.chunks
      };
      this.event = null;
      this.data = [];
      this.chunks = [];
      return G;
    }
    this.chunks.push(A);
    if (A.startsWith(":")) {
      return null;
    }
    let [B, Q, Z] = hQ6(A, ":");
    if (Z.startsWith(" ")) {
      Z = Z.substring(1);
    }
    if (B === "event") {
      this.event = Z;
    } else if (B === "data") {
      this.data.push(Z);
    }
    return null;
  }
}