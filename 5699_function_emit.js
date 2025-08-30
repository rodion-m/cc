_emit(A, ...B) {
    if (kA(this, m71, "f")) {
      return;
    }
    if (A === "end") {
      eQ(this, m71, true, "f");
      kA(this, NT1, "f").call(this);
    }
    let Q = kA(this, zP, "f")[A];
    if (Q) {
      kA(this, zP, "f")[A] = Q.filter(Z => !Z.once);
      Q.forEach(({
        listener: Z
      }) => Z(...B));
    }
    if (A === "abort") {
      let Z = B[0];
      if (!kA(this, At, "f") && !Q?.length) {
        Promise.reject(Z);
      }
      kA(this, h71, "f").call(this, Z);
      kA(this, u71, "f").call(this, Z);
      this._emit("end");
      return;
    }
    if (A === "error") {
      let Z = B[0];
      if (!kA(this, At, "f") && !Q?.length) {
        Promise.reject(Z);
      }
      kA(this, h71, "f").call(this, Z);
      kA(this, u71, "f").call(this, Z);
      this._emit("end");
    }
  }