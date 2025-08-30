Rg0 => {
  Object.defineProperty(Rg0, "__esModule", {
    value: true
  });
  function Ng0(A, B) {
    let Q = 0;
    for (let Z = A.length - 1; Z >= 0; Z--) {
      let G = A[Z];
      if (G === ".") {
        A.splice(Z, 1);
      } else if (G === "..") {
        A.splice(Z, 1);
        Q++;
      } else if (Q) {
        A.splice(Z, 1);
        Q--;
      }
    }
    if (B) {
      for (; Q--; Q) {
        A.unshift("..");
      }
    }
    return A;
  }
  var IGQ = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
  function Lg0(A) {
    let B = A.length > 1024 ? `<truncated>${A.slice(-1024)}` : A;
    let Q = IGQ.exec(B);
    if (Q) {
      return Q.slice(1);
    } else {
      return [];
    }
  }
  function Lc1(...A) {
    let B = "";
    let Q = false;
    for (let Z = A.length - 1; Z >= -1 && !Q; Z--) {
      let G = Z >= 0 ? A[Z] : "/";
      if (!G) {
        continue;
      }
      B = `${G}/${B}`;
      Q = G.charAt(0) === "/";
    }
    B = Ng0(B.split("/").filter(Z => !!Z), !Q).join("/");
    return (Q ? "/" : "") + B || ".";
  }
  function qg0(A) {
    let B = 0;
    for (; B < A.length; B++) {
      if (A[B] !== "") {
        break;
      }
    }
    let Q = A.length - 1;
    for (; Q >= 0; Q--) {
      if (A[Q] !== "") {
        break;
      }
    }
    if (B > Q) {
      return [];
    }
    return A.slice(B, Q - B + 1);
  }
  function WGQ(A, B) {
    A = Lc1(A).slice(1);
    B = Lc1(B).slice(1);
    let Q = qg0(A.split("/"));
    let Z = qg0(B.split("/"));
    let G = Math.min(Q.length, Z.length);
    let Y = G;
    for (let W = 0; W < G; W++) {
      if (Q[W] !== Z[W]) {
        Y = W;
        break;
      }
    }
    let I = [];
    for (let W = Y; W < Q.length; W++) {
      I.push("..");
    }
    I = I.concat(Z.slice(Y));
    return I.join("/");
  }
  function Mg0(A) {
    let B = Og0(A);
    let Q = A.slice(-1) === "/";
    let Z = Ng0(A.split("/").filter(G => !!G), !B).join("/");
    if (!Z && !B) {
      Z = ".";
    }
    if (Z && Q) {
      Z += "/";
    }
    return (B ? "/" : "") + Z;
  }
  function Og0(A) {
    return A.charAt(0) === "/";
  }
  function JGQ(...A) {
    return Mg0(A.join("/"));
  }
  function XGQ(A) {
    let B = Lg0(A);
    let Q = B[0];
    let Z = B[1];
    if (!Q && !Z) {
      return ".";
    }
    if (Z) {
      Z = Z.slice(0, Z.length - 1);
    }
    return Q + Z;
  }
  function FGQ(A, B) {
    let Q = Lg0(A)[2];
    if (B && Q.slice(B.length * -1) === B) {
      Q = Q.slice(0, Q.length - B.length);
    }
    return Q;
  }
  Rg0.basename = FGQ;
  Rg0.dirname = XGQ;
  Rg0.isAbsolute = Og0;
  Rg0.join = JGQ;
  Rg0.normalizePath = Mg0;
  Rg0.relative = WGQ;
  Rg0.resolve = Lc1;
}