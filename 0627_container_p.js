class p_ {
  constructor() {
    iz.set(this, undefined);
    nz.set(this, undefined);
    eQ(this, iz, new Uint8Array(), "f");
    eQ(this, nz, null, "f");
  }
  decode(A) {
    if (A == null) {
      return [];
    }
    let B = A instanceof ArrayBuffer ? new Uint8Array(A) : typeof A === "string" ? S71(A) : A;
    eQ(this, iz, wy2([kA(this, iz, "f"), B]), "f");
    let Q = [];
    let Z;
    while ((Z = xQ6(kA(this, iz, "f"), kA(this, nz, "f"))) != null) {
      if (Z.carriage && kA(this, nz, "f") == null) {
        eQ(this, nz, Z.index, "f");
        continue;
      }
      if (kA(this, nz, "f") != null && (Z.index !== kA(this, nz, "f") + 1 || Z.carriage)) {
        Q.push(oW0(kA(this, iz, "f").subarray(0, kA(this, nz, "f") - 1)));
        eQ(this, iz, kA(this, iz, "f").subarray(kA(this, nz, "f")), "f");
        eQ(this, nz, null, "f");
        continue;
      }
      let G = kA(this, nz, "f") !== null ? Z.preceding - 1 : Z.preceding;
      let Y = oW0(kA(this, iz, "f").subarray(0, G));
      Q.push(Y);
      eQ(this, iz, kA(this, iz, "f").subarray(Z.index), "f");
      eQ(this, nz, null, "f");
    }
    return Q;
  }
  flush() {
    if (!kA(this, iz, "f").length) {
      return [];
    }
    return this.decode(`
`);
  }
}