(qf8, eP2) => {
  var gP2 = X1("child_process");
  var {
    isLinux: ho,
    getReport: uP2
  } = xP2();
  var {
    LDD_PATH: bR1,
    readFile: mP2,
    readFileSync: dP2
  } = fP2();
  var cL;
  var lL;
  var v_ = "";
  var cP2 = () => {
    if (!v_) {
      return new Promise(A => {
        gP2.exec("getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true", (B, Q) => {
          v_ = B ? " " : Q;
          A(v_);
        });
      });
    }
    return v_;
  };
  var lP2 = () => {
    if (!v_) {
      try {
        v_ = gP2.execSync("getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true", {
          encoding: "utf8"
        });
      } catch (A) {
        v_ = " ";
      }
    }
    return v_;
  };
  var b_ = "glibc";
  var pP2 = /LIBC[a-z0-9 \-).]*?(\d+\.\d+)/i;
  var fo = "musl";
  var m06 = A => A.includes("libc.musl-") || A.includes("ld-musl-");
  var iP2 = () => {
    let A = uP2();
    if (A.header && A.header.glibcVersionRuntime) {
      return b_;
    }
    if (Array.isArray(A.sharedObjects)) {
      if (A.sharedObjects.some(m06)) {
        return fo;
      }
    }
    return null;
  };
  var nP2 = A => {
    let [B, Q] = A.split(/[\r\n]+/);
    if (B && B.includes(b_)) {
      return b_;
    }
    if (Q && Q.includes(fo)) {
      return fo;
    }
    return null;
  };
  var aP2 = A => {
    if (A.includes("musl")) {
      return fo;
    }
    if (A.includes("GNU C Library")) {
      return b_;
    }
    return null;
  };
  var d06 = async () => {
    if (cL !== undefined) {
      return cL;
    }
    cL = null;
    try {
      let A = await mP2(bR1);
      cL = aP2(A);
    } catch (A) {}
    return cL;
  };
  var c06 = () => {
    if (cL !== undefined) {
      return cL;
    }
    cL = null;
    try {
      let A = dP2(bR1);
      cL = aP2(A);
    } catch (A) {}
    return cL;
  };
  var sP2 = async () => {
    let A = null;
    if (ho()) {
      A = await d06();
      if (!A) {
        A = iP2();
      }
      if (!A) {
        let B = await cP2();
        A = nP2(B);
      }
    }
    return A;
  };
  var rP2 = () => {
    let A = null;
    if (ho()) {
      A = c06();
      if (!A) {
        A = iP2();
      }
      if (!A) {
        let B = lP2();
        A = nP2(B);
      }
    }
    return A;
  };
  var l06 = async () => ho() && (await sP2()) !== b_;
  var p06 = () => ho() && rP2() !== b_;
  var i06 = async () => {
    if (lL !== undefined) {
      return lL;
    }
    lL = null;
    try {
      let B = (await mP2(bR1)).match(pP2);
      if (B) {
        lL = B[1];
      }
    } catch (A) {}
    return lL;
  };
  var n06 = () => {
    if (lL !== undefined) {
      return lL;
    }
    lL = null;
    try {
      let B = dP2(bR1).match(pP2);
      if (B) {
        lL = B[1];
      }
    } catch (A) {}
    return lL;
  };
  var oP2 = () => {
    let A = uP2();
    if (A.header && A.header.glibcVersionRuntime) {
      return A.header.glibcVersionRuntime;
    }
    return null;
  };
  var hP2 = A => A.trim().split(/\s+/)[1];
  var tP2 = A => {
    let [B, Q, Z] = A.split(/[\r\n]+/);
    if (B && B.includes(b_)) {
      return hP2(B);
    }
    if (Q && Z && Q.includes(fo)) {
      return hP2(Z);
    }
    return null;
  };
  var a06 = async () => {
    let A = null;
    if (ho()) {
      A = await i06();
      if (!A) {
        A = oP2();
      }
      if (!A) {
        let B = await cP2();
        A = tP2(B);
      }
    }
    return A;
  };
  var s06 = () => {
    let A = null;
    if (ho()) {
      A = n06();
      if (!A) {
        A = oP2();
      }
      if (!A) {
        let B = lP2();
        A = tP2(B);
      }
    }
    return A;
  };
  eP2.exports = {
    GLIBC: b_,
    MUSL: fo,
    family: sP2,
    familySync: rP2,
    isNonGlibcLinux: l06,
    isNonGlibcLinuxSync: p06,
    version: a06,
    versionSync: s06
  };
}