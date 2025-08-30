_emit(A, ...B) {
    if (kA(this, n71, "f")) {
      return;
    }
    if (A === "end") {
      eQ(this, n71, true, "f");
      kA(this, jT1, "f").call(this);
    }
    let Q = kA(this, DP, "f")[A];
    if (Q) {
      kA(this, DP, "f")[A] = Q.filter(Z => !Z.once);
      Q.forEach(({
        listener: Z
      }) => Z(...B));
    }
    if (A === "abort") {
      let Z = B[0];
      if (!kA(this, Qt, "f") && !Q?.length) {
        Promise.reject(Z);
      }
      kA(this, l71, "f").call(this, Z);
      kA(this, i71, "f").call(this, Z);
      this._emit("end");
      return;
    }
    if (A === "error") {
      let Z = B[0];
      if (!kA(this, Qt, "f") && !Q?.length) {
        Promise.reject(Z);
      }
      kA(this, l71, "f").call(this, Z);
      kA(this, i71, "f").call(this, Z);
      this._emit("end");
    }
  }