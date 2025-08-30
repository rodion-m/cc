async _getEntryType(A) {
    if (!A && this._statsProp in A) {
      return "";
    }
    let B = A[this._statsProp];
    if (B.isFile()) {
      return "file";
    }
    if (B.isDirectory()) {
      return "directory";
    }
    if (B && B.isSymbolicLink()) {
      let Q = A.fullPath;
      try {
        let Z = await UY9(Q);
        let G = await _FA(Z);
        if (G.isFile()) {
          return "file";
        }
        if (G.isDirectory()) {
          let Y = Z.length;
          if (Q.startsWith(Z) && Q.substr(Y, 1) === qY9) {
            let I = new Error(`Circular symlink detected: "${Q}" points to "${Z}"`);
            I.code = hFA;
            return this._onError(I);
          }
          return "directory";
        }
      } catch (Z) {
        this._onError(Z);
        return "";
      }
    }
  }