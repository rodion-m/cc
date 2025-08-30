(ez6, VV) => {
  var Tz6 = Pl2();
  var eJ = vF0();
  var {
    utf8DecodeWithoutBOM: Pz6
  } = cS1();
  var {
    percentDecodeString: Sz6,
    utf8PercentEncodeCodePoint: iS1,
    utf8PercentEncodeString: nS1,
    isC0ControlPercentEncode: cl2,
    isFragmentPercentEncode: jz6,
    isQueryPercentEncode: yz6,
    isSpecialQueryPercentEncode: kz6,
    isPathPercentEncode: _z6,
    isUserinfoPercentEncode: uF0
  } = lS1();
  function A2(A) {
    return A.codePointAt(0);
  }
  var ll2 = {
    ftp: 21,
    file: null,
    http: 80,
    https: 443,
    ws: 80,
    wss: 443
  };
  var G4 = Symbol("failure");
  function gl2(A) {
    return [...A].length;
  }
  function ul2(A, B) {
    let Q = A[B];
    if (isNaN(Q)) {
      return undefined;
    } else {
      return String.fromCodePoint(Q);
    }
  }
  function ml2(A) {
    return A === "." || A.toLowerCase() === "%2e";
  }
  function xz6(A) {
    A = A.toLowerCase();
    return A === ".." || A === "%2e." || A === ".%2e" || A === "%2e%2e";
  }
  function vz6(A, B) {
    return eJ.isASCIIAlpha(A) && (B === A2(":") || B === A2("|"));
  }
  function pl2(A) {
    return A.length === 2 && eJ.isASCIIAlpha(A.codePointAt(0)) && (A[1] === ":" || A[1] === "|");
  }
  function bz6(A) {
    return A.length === 2 && eJ.isASCIIAlpha(A.codePointAt(0)) && A[1] === ":";
  }
  function il2(A) {
    return A.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|\/|:|<|>|\?|@|\[|\\|\]|\^|\|/u) !== -1;
  }
  function fz6(A) {
    return il2(A) || A.search(/[\u0000-\u001F]|%|\u007F/u) !== -1;
  }
  function pS1(A) {
    return ll2[A] !== undefined;
  }
  function tJ(A) {
    return pS1(A.scheme);
  }
  function hF0(A) {
    return !pS1(A.scheme);
  }
  function nl2(A) {
    return ll2[A];
  }
  function al2(A) {
    if (A === "") {
      return G4;
    }
    let B = 10;
    if (A.length >= 2 && A.charAt(0) === "0" && A.charAt(1).toLowerCase() === "x") {
      A = A.substring(2);
      B = 16;
    } else if (A.length >= 2 && A.charAt(0) === "0") {
      A = A.substring(1);
      B = 8;
    }
    if (A === "") {
      return 0;
    }
    let Q = /[^0-7]/u;
    if (B === 10) {
      Q = /[^0-9]/u;
    }
    if (B === 16) {
      Q = /[^0-9A-Fa-f]/u;
    }
    if (Q.test(A)) {
      return G4;
    }
    return parseInt(A, B);
  }
  function hz6(A) {
    let B = A.split(".");
    if (B[B.length - 1] === "") {
      if (B.length > 1) {
        B.pop();
      }
    }
    if (B.length > 4) {
      return G4;
    }
    let Q = [];
    for (let Y of B) {
      let I = al2(Y);
      if (I === G4) {
        return G4;
      }
      Q.push(I);
    }
    for (let Y = 0; Y < Q.length - 1; ++Y) {
      if (Q[Y] > 255) {
        return G4;
      }
    }
    if (Q[Q.length - 1] >= 256 ** (5 - Q.length)) {
      return G4;
    }
    let Z = Q.pop();
    let G = 0;
    for (let Y of Q) {
      Z += Y * 256 ** (3 - G);
      ++G;
    }
    return Z;
  }
  function gz6(A) {
    let B = "";
    let Q = A;
    for (let Z = 1; Z <= 4; ++Z) {
      B = String(Q % 256) + B;
      if (Z !== 4) {
        B = `.${B}`;
      }
      Q = Math.floor(Q / 256);
    }
    return B;
  }
  function uz6(A) {
    let B = [0, 0, 0, 0, 0, 0, 0, 0];
    let Q = 0;
    let Z = null;
    let G = 0;
    A = Array.from(A, Y => Y.codePointAt(0));
    if (A[G] === A2(":")) {
      if (A[G + 1] !== A2(":")) {
        return G4;
      }
      G += 2;
      ++Q;
      Z = Q;
    }
    while (G < A.length) {
      if (Q === 8) {
        return G4;
      }
      if (A[G] === A2(":")) {
        if (Z !== null) {
          return G4;
        }
        ++G;
        ++Q;
        Z = Q;
        continue;
      }
      let Y = 0;
      let I = 0;
      while (I < 4 && eJ.isASCIIHex(A[G])) {
        Y = Y * 16 + parseInt(ul2(A, G), 16);
        ++G;
        ++I;
      }
      if (A[G] === A2(".")) {
        if (I === 0) {
          return G4;
        }
        G -= I;
        if (Q > 6) {
          return G4;
        }
        let W = 0;
        while (A[G] !== undefined) {
          let J = null;
          if (W > 0) {
            if (A[G] === A2(".") && W < 4) {
              ++G;
            } else {
              return G4;
            }
          }
          if (!eJ.isASCIIDigit(A[G])) {
            return G4;
          }
          while (eJ.isASCIIDigit(A[G])) {
            let X = parseInt(ul2(A, G));
            if (J === null) {
              J = X;
            } else if (J === 0) {
              return G4;
            } else {
              J = J * 10 + X;
            }
            if (J > 255) {
              return G4;
            }
            ++G;
          }
          B[Q] = B[Q] * 256 + J;
          ++W;
          if (W === 2 || W === 4) {
            ++Q;
          }
        }
        if (W !== 4) {
          return G4;
        }
        break;
      } else if (A[G] === A2(":")) {
        ++G;
        if (A[G] === undefined) {
          return G4;
        }
      } else if (A[G] !== undefined) {
        return G4;
      }
      B[Q] = Y;
      ++Q;
    }
    if (Z !== null) {
      let Y = Q - Z;
      Q = 7;
      while (Q !== 0 && Y > 0) {
        let I = B[Z + Y - 1];
        B[Z + Y - 1] = B[Q];
        B[Q] = I;
        --Q;
        --Y;
      }
    } else if (Z === null && Q !== 8) {
      return G4;
    }
    return B;
  }
  function mz6(A) {
    let B = "";
    let Q = lz6(A);
    let Z = false;
    for (let G = 0; G <= 7; ++G) {
      if (Z && A[G] === 0) {
        continue;
      } else if (Z) {
        Z = false;
      }
      if (Q === G) {
        B += G === 0 ? "::" : ":";
        Z = true;
        continue;
      }
      B += A[G].toString(16);
      if (G !== 7) {
        B += ":";
      }
    }
    return B;
  }
  function gF0(A, B = false) {
    if (A[0] === "[") {
      if (A[A.length - 1] !== "]") {
        return G4;
      }
      return uz6(A.substring(1, A.length - 1));
    }
    if (B) {
      return cz6(A);
    }
    let Q = Pz6(Sz6(A));
    let Z = pz6(Q);
    if (Z === G4) {
      return G4;
    }
    if (dz6(Z)) {
      return hz6(Z);
    }
    return Z;
  }
  function dz6(A) {
    let B = A.split(".");
    if (B[B.length - 1] === "") {
      if (B.length === 1) {
        return false;
      }
      B.pop();
    }
    let Q = B[B.length - 1];
    if (al2(Q) !== G4) {
      return true;
    }
    if (/^[0-9]+$/u.test(Q)) {
      return true;
    }
    return false;
  }
  function cz6(A) {
    if (il2(A)) {
      return G4;
    }
    return nS1(A, cl2);
  }
  function lz6(A) {
    let B = null;
    let Q = 1;
    let Z = null;
    let G = 0;
    for (let Y = 0; Y < A.length; ++Y) {
      if (A[Y] !== 0) {
        if (G > Q) {
          B = Z;
          Q = G;
        }
        Z = null;
        G = 0;
      } else {
        if (Z === null) {
          Z = Y;
        }
        ++G;
      }
    }
    if (G > Q) {
      return Z;
    }
    return B;
  }
  function mF0(A) {
    if (typeof A === "number") {
      return gz6(A);
    }
    if (A instanceof Array) {
      return `[${mz6(A)}]`;
    }
    return A;
  }
  function pz6(A, B = false) {
    let Q = Tz6.toASCII(A, {
      checkHyphens: B,
      checkBidi: true,
      checkJoiners: true,
      useSTD3ASCIIRules: B,
      transitionalProcessing: false,
      verifyDNSLength: B,
      ignoreInvalidPunycode: false
    });
    if (Q === null) {
      return G4;
    }
    if (!B) {
      if (Q === "") {
        return G4;
      }
      if (fz6(Q)) {
        return G4;
      }
    }
    return Q;
  }
  function iz6(A) {
    let B = 0;
    let Q = A.length;
    for (; B < Q; ++B) {
      if (A.charCodeAt(B) > 32) {
        break;
      }
    }
    for (; Q > B; --Q) {
      if (A.charCodeAt(Q - 1) > 32) {
        break;
      }
    }
    return A.substring(B, Q);
  }
  function nz6(A) {
    return A.replace(/\u0009|\u000A|\u000D/ug, "");
  }
  function sl2(A) {
    let {
      path: B
    } = A;
    if (B.length === 0) {
      return;
    }
    if (A.scheme === "file" && B.length === 1 && sz6(B[0])) {
      return;
    }
    B.pop();
  }
  function rl2(A) {
    return A.username !== "" || A.password !== "";
  }
  function az6(A) {
    return A.host === null || A.host === "" || A.scheme === "file";
  }
  function $31(A) {
    return typeof A.path === "string";
  }
  function sz6(A) {
    return /^[A-Za-z]:$/u.test(A);
  }
  function SG(A, B, Q, Z, G) {
    this.pointer = 0;
    this.input = A;
    this.base = B || null;
    this.encodingOverride = Q || "utf-8";
    this.stateOverride = G;
    this.url = Z;
    this.failure = false;
    this.parseError = false;
    if (!this.url) {
      this.url = {
        scheme: "",
        username: "",
        password: "",
        host: null,
        port: null,
        path: [],
        query: null,
        fragment: null
      };
      let I = iz6(this.input);
      if (I !== this.input) {
        this.parseError = true;
      }
      this.input = I;
    }
    let Y = nz6(this.input);
    if (Y !== this.input) {
      this.parseError = true;
    }
    this.input = Y;
    this.state = G || "scheme start";
    this.buffer = "";
    this.atFlag = false;
    this.arrFlag = false;
    this.passwordTokenSeenFlag = false;
    this.input = Array.from(this.input, I => I.codePointAt(0));
    for (; this.pointer <= this.input.length; ++this.pointer) {
      let I = this.input[this.pointer];
      let W = isNaN(I) ? undefined : String.fromCodePoint(I);
      let J = this[`parse ${this.state}`](I, W);
      if (!J) {
        break;
      } else if (J === G4) {
        this.failure = true;
        break;
      }
    }
  }
  SG.prototype["parse scheme start"] = function A(B, Q) {
    if (eJ.isASCIIAlpha(B)) {
      this.buffer += Q.toLowerCase();
      this.state = "scheme";
    } else if (!this.stateOverride) {
      this.state = "no scheme";
      --this.pointer;
    } else {
      this.parseError = true;
      return G4;
    }
    return true;
  };
  SG.prototype["parse scheme"] = function A(B, Q) {
    if (eJ.isASCIIAlphanumeric(B) || B === A2("+") || B === A2("-") || B === A2(".")) {
      this.buffer += Q.toLowerCase();
    } else if (B === A2(":")) {
      if (this.stateOverride) {
        if (tJ(this.url) && !pS1(this.buffer)) {
          return false;
        }
        if (!tJ(this.url) && pS1(this.buffer)) {
          return false;
        }
        if ((rl2(this.url) || this.url.port !== null) && this.buffer === "file") {
          return false;
        }
        if (this.url.scheme === "file" && this.url.host === "") {
          return false;
        }
      }
      this.url.scheme = this.buffer;
      if (this.stateOverride) {
        if (this.url.port === nl2(this.url.scheme)) {
          this.url.port = null;
        }
        return false;
      }
      this.buffer = "";
      if (this.url.scheme === "file") {
        if (this.input[this.pointer + 1] !== A2("/") || this.input[this.pointer + 2] !== A2("/")) {
          this.parseError = true;
        }
        this.state = "file";
      } else if (tJ(this.url) && this.base !== null && this.base.scheme === this.url.scheme) {
        this.state = "special relative or authority";
      } else if (tJ(this.url)) {
        this.state = "special authority slashes";
      } else if (this.input[this.pointer + 1] === A2("/")) {
        this.state = "path or authority";
        ++this.pointer;
      } else {
        this.url.path = "";
        this.state = "opaque path";
      }
    } else if (!this.stateOverride) {
      this.buffer = "";
      this.state = "no scheme";
      this.pointer = -1;
    } else {
      this.parseError = true;
      return G4;
    }
    return true;
  };
  SG.prototype["parse no scheme"] = function A(B) {
    if (this.base === null || $31(this.base) && B !== A2("#")) {
      return G4;
    } else if ($31(this.base) && B === A2("#")) {
      this.url.scheme = this.base.scheme;
      this.url.path = this.base.path;
      this.url.query = this.base.query;
      this.url.fragment = "";
      this.state = "fragment";
    } else if (this.base.scheme === "file") {
      this.state = "file";
      --this.pointer;
    } else {
      this.state = "relative";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse special relative or authority"] = function A(B) {
    if (B === A2("/") && this.input[this.pointer + 1] === A2("/")) {
      this.state = "special authority ignore slashes";
      ++this.pointer;
    } else {
      this.parseError = true;
      this.state = "relative";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse path or authority"] = function A(B) {
    if (B === A2("/")) {
      this.state = "authority";
    } else {
      this.state = "path";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse relative"] = function A(B) {
    this.url.scheme = this.base.scheme;
    if (B === A2("/")) {
      this.state = "relative slash";
    } else if (tJ(this.url) && B === A2("\\")) {
      this.parseError = true;
      this.state = "relative slash";
    } else {
      this.url.username = this.base.username;
      this.url.password = this.base.password;
      this.url.host = this.base.host;
      this.url.port = this.base.port;
      this.url.path = this.base.path.slice();
      this.url.query = this.base.query;
      if (B === A2("?")) {
        this.url.query = "";
        this.state = "query";
      } else if (B === A2("#")) {
        this.url.fragment = "";
        this.state = "fragment";
      } else if (!isNaN(B)) {
        this.url.query = null;
        this.url.path.pop();
        this.state = "path";
        --this.pointer;
      }
    }
    return true;
  };
  SG.prototype["parse relative slash"] = function A(B) {
    if (tJ(this.url) && (B === A2("/") || B === A2("\\"))) {
      if (B === A2("\\")) {
        this.parseError = true;
      }
      this.state = "special authority ignore slashes";
    } else if (B === A2("/")) {
      this.state = "authority";
    } else {
      this.url.username = this.base.username;
      this.url.password = this.base.password;
      this.url.host = this.base.host;
      this.url.port = this.base.port;
      this.state = "path";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse special authority slashes"] = function A(B) {
    if (B === A2("/") && this.input[this.pointer + 1] === A2("/")) {
      this.state = "special authority ignore slashes";
      ++this.pointer;
    } else {
      this.parseError = true;
      this.state = "special authority ignore slashes";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse special authority ignore slashes"] = function A(B) {
    if (B !== A2("/") && B !== A2("\\")) {
      this.state = "authority";
      --this.pointer;
    } else {
      this.parseError = true;
    }
    return true;
  };
  SG.prototype["parse authority"] = function A(B, Q) {
    if (B === A2("@")) {
      this.parseError = true;
      if (this.atFlag) {
        this.buffer = `%40${this.buffer}`;
      }
      this.atFlag = true;
      let Z = gl2(this.buffer);
      for (let G = 0; G < Z; ++G) {
        let Y = this.buffer.codePointAt(G);
        if (Y === A2(":") && !this.passwordTokenSeenFlag) {
          this.passwordTokenSeenFlag = true;
          continue;
        }
        let I = iS1(Y, uF0);
        if (this.passwordTokenSeenFlag) {
          this.url.password += I;
        } else {
          this.url.username += I;
        }
      }
      this.buffer = "";
    } else if (isNaN(B) || B === A2("/") || B === A2("?") || B === A2("#") || tJ(this.url) && B === A2("\\")) {
      if (this.atFlag && this.buffer === "") {
        this.parseError = true;
        return G4;
      }
      this.pointer -= gl2(this.buffer) + 1;
      this.buffer = "";
      this.state = "host";
    } else {
      this.buffer += Q;
    }
    return true;
  };
  SG.prototype["parse hostname"] = SG.prototype["parse host"] = function A(B, Q) {
    if (this.stateOverride && this.url.scheme === "file") {
      --this.pointer;
      this.state = "file host";
    } else if (B === A2(":") && !this.arrFlag) {
      if (this.buffer === "") {
        this.parseError = true;
        return G4;
      }
      if (this.stateOverride === "hostname") {
        return false;
      }
      let Z = gF0(this.buffer, hF0(this.url));
      if (Z === G4) {
        return G4;
      }
      this.url.host = Z;
      this.buffer = "";
      this.state = "port";
    } else if (isNaN(B) || B === A2("/") || B === A2("?") || B === A2("#") || tJ(this.url) && B === A2("\\")) {
      --this.pointer;
      if (tJ(this.url) && this.buffer === "") {
        this.parseError = true;
        return G4;
      } else if (this.stateOverride && this.buffer === "" && (rl2(this.url) || this.url.port !== null)) {
        this.parseError = true;
        return false;
      }
      let Z = gF0(this.buffer, hF0(this.url));
      if (Z === G4) {
        return G4;
      }
      this.url.host = Z;
      this.buffer = "";
      this.state = "path start";
      if (this.stateOverride) {
        return false;
      }
    } else {
      if (B === A2("[")) {
        this.arrFlag = true;
      } else if (B === A2("]")) {
        this.arrFlag = false;
      }
      this.buffer += Q;
    }
    return true;
  };
  SG.prototype["parse port"] = function A(B, Q) {
    if (eJ.isASCIIDigit(B)) {
      this.buffer += Q;
    } else if (isNaN(B) || B === A2("/") || B === A2("?") || B === A2("#") || tJ(this.url) && B === A2("\\") || this.stateOverride) {
      if (this.buffer !== "") {
        let Z = parseInt(this.buffer);
        if (Z > 65535) {
          this.parseError = true;
          return G4;
        }
        this.url.port = Z === nl2(this.url.scheme) ? null : Z;
        this.buffer = "";
      }
      if (this.stateOverride) {
        return false;
      }
      this.state = "path start";
      --this.pointer;
    } else {
      this.parseError = true;
      return G4;
    }
    return true;
  };
  var rz6 = new Set([A2("/"), A2("\\"), A2("?"), A2("#")]);
  function ol2(A, B) {
    let Q = A.length - B;
    return Q >= 2 && vz6(A[B], A[B + 1]) && (Q === 2 || rz6.has(A[B + 2]));
  }
  SG.prototype["parse file"] = function A(B) {
    this.url.scheme = "file";
    this.url.host = "";
    if (B === A2("/") || B === A2("\\")) {
      if (B === A2("\\")) {
        this.parseError = true;
      }
      this.state = "file slash";
    } else if (this.base !== null && this.base.scheme === "file") {
      this.url.host = this.base.host;
      this.url.path = this.base.path.slice();
      this.url.query = this.base.query;
      if (B === A2("?")) {
        this.url.query = "";
        this.state = "query";
      } else if (B === A2("#")) {
        this.url.fragment = "";
        this.state = "fragment";
      } else if (!isNaN(B)) {
        this.url.query = null;
        if (!ol2(this.input, this.pointer)) {
          sl2(this.url);
        } else {
          this.parseError = true;
          this.url.path = [];
        }
        this.state = "path";
        --this.pointer;
      }
    } else {
      this.state = "path";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse file slash"] = function A(B) {
    if (B === A2("/") || B === A2("\\")) {
      if (B === A2("\\")) {
        this.parseError = true;
      }
      this.state = "file host";
    } else {
      if (this.base !== null && this.base.scheme === "file") {
        if (!ol2(this.input, this.pointer) && bz6(this.base.path[0])) {
          this.url.path.push(this.base.path[0]);
        }
        this.url.host = this.base.host;
      }
      this.state = "path";
      --this.pointer;
    }
    return true;
  };
  SG.prototype["parse file host"] = function A(B, Q) {
    if (isNaN(B) || B === A2("/") || B === A2("\\") || B === A2("?") || B === A2("#")) {
      --this.pointer;
      if (!this.stateOverride && pl2(this.buffer)) {
        this.parseError = true;
        this.state = "path";
      } else if (this.buffer === "") {
        this.url.host = "";
        if (this.stateOverride) {
          return false;
        }
        this.state = "path start";
      } else {
        let Z = gF0(this.buffer, hF0(this.url));
        if (Z === G4) {
          return G4;
        }
        if (Z === "localhost") {
          Z = "";
        }
        this.url.host = Z;
        if (this.stateOverride) {
          return false;
        }
        this.buffer = "";
        this.state = "path start";
      }
    } else {
      this.buffer += Q;
    }
    return true;
  };
  SG.prototype["parse path start"] = function A(B) {
    if (tJ(this.url)) {
      if (B === A2("\\")) {
        this.parseError = true;
      }
      this.state = "path";
      if (B !== A2("/") && B !== A2("\\")) {
        --this.pointer;
      }
    } else if (!this.stateOverride && B === A2("?")) {
      this.url.query = "";
      this.state = "query";
    } else if (!this.stateOverride && B === A2("#")) {
      this.url.fragment = "";
      this.state = "fragment";
    } else if (B !== undefined) {
      this.state = "path";
      if (B !== A2("/")) {
        --this.pointer;
      }
    } else if (this.stateOverride && this.url.host === null) {
      this.url.path.push("");
    }
    return true;
  };
  SG.prototype["parse path"] = function A(B) {
    if (isNaN(B) || B === A2("/") || tJ(this.url) && B === A2("\\") || !this.stateOverride && (B === A2("?") || B === A2("#"))) {
      if (tJ(this.url) && B === A2("\\")) {
        this.parseError = true;
      }
      if (xz6(this.buffer)) {
        sl2(this.url);
        if (B !== A2("/") && (!tJ(this.url) || B !== A2("\\"))) {
          this.url.path.push("");
        }
      } else if (ml2(this.buffer) && B !== A2("/") && (!tJ(this.url) || B !== A2("\\"))) {
        this.url.path.push("");
      } else if (!ml2(this.buffer)) {
        if (this.url.scheme === "file" && this.url.path.length === 0 && pl2(this.buffer)) {
          this.buffer = `${this.buffer[0]}:`;
        }
        this.url.path.push(this.buffer);
      }
      this.buffer = "";
      if (B === A2("?")) {
        this.url.query = "";
        this.state = "query";
      }
      if (B === A2("#")) {
        this.url.fragment = "";
        this.state = "fragment";
      }
    } else {
      if (B === A2("%") && (!eJ.isASCIIHex(this.input[this.pointer + 1]) || !eJ.isASCIIHex(this.input[this.pointer + 2]))) {
        this.parseError = true;
      }
      this.buffer += iS1(B, _z6);
    }
    return true;
  };
  SG.prototype["parse opaque path"] = function A(B) {
    if (B === A2("?")) {
      this.url.query = "";
      this.state = "query";
    } else if (B === A2("#")) {
      this.url.fragment = "";
      this.state = "fragment";
    } else if (B === A2(" ")) {
      let Q = this.input[this.pointer + 1];
      if (Q === A2("?") || Q === A2("#")) {
        this.url.path += "%20";
      } else {
        this.url.path += " ";
      }
    } else {
      if (!isNaN(B) && B !== A2("%")) {
        this.parseError = true;
      }
      if (B === A2("%") && (!eJ.isASCIIHex(this.input[this.pointer + 1]) || !eJ.isASCIIHex(this.input[this.pointer + 2]))) {
        this.parseError = true;
      }
      if (!isNaN(B)) {
        this.url.path += iS1(B, cl2);
      }
    }
    return true;
  };
  SG.prototype["parse query"] = function A(B, Q) {
    if (!tJ(this.url) || this.url.scheme === "ws" || this.url.scheme === "wss") {
      this.encodingOverride = "utf-8";
    }
    if (!this.stateOverride && B === A2("#") || isNaN(B)) {
      let Z = tJ(this.url) ? kz6 : yz6;
      this.url.query += nS1(this.buffer, Z);
      this.buffer = "";
      if (B === A2("#")) {
        this.url.fragment = "";
        this.state = "fragment";
      }
    } else if (!isNaN(B)) {
      if (B === A2("%") && (!eJ.isASCIIHex(this.input[this.pointer + 1]) || !eJ.isASCIIHex(this.input[this.pointer + 2]))) {
        this.parseError = true;
      }
      this.buffer += Q;
    }
    return true;
  };
  SG.prototype["parse fragment"] = function A(B) {
    if (!isNaN(B)) {
      if (B === A2("%") && (!eJ.isASCIIHex(this.input[this.pointer + 1]) || !eJ.isASCIIHex(this.input[this.pointer + 2]))) {
        this.parseError = true;
      }
      this.url.fragment += iS1(B, jz6);
    }
    return true;
  };
  function oz6(A, B) {
    let Q = `${A.scheme}:`;
    if (A.host !== null) {
      Q += "//";
      if (A.username !== "" || A.password !== "") {
        Q += A.username;
        if (A.password !== "") {
          Q += `:${A.password}`;
        }
        Q += "@";
      }
      Q += mF0(A.host);
      if (A.port !== null) {
        Q += `:${A.port}`;
      }
    }
    if (A.host === null && !$31(A) && A.path.length > 1 && A.path[0] === "") {
      Q += "/.";
    }
    Q += dF0(A);
    if (A.query !== null) {
      Q += `?${A.query}`;
    }
    if (!B && A.fragment !== null) {
      Q += `#${A.fragment}`;
    }
    return Q;
  }
  function tz6(A) {
    let B = `${A.scheme}://`;
    B += mF0(A.host);
    if (A.port !== null) {
      B += `:${A.port}`;
    }
    return B;
  }
  function dF0(A) {
    if ($31(A)) {
      return A.path;
    }
    let B = "";
    for (let Q of A.path) {
      B += `/${Q}`;
    }
    return B;
  }
  ez6.serializeURL = oz6;
  ez6.serializePath = dF0;
  ez6.serializeURLOrigin = function (A) {
    switch (A.scheme) {
      case "blob":
        {
          let B = ez6.parseURL(dF0(A));
          if (B === null) {
            return "null";
          }
          if (B.scheme !== "http" && B.scheme !== "https") {
            return "null";
          }
          return ez6.serializeURLOrigin(B);
        }
      case "ftp":
      case "http":
      case "https":
      case "ws":
      case "wss":
        return tz6({
          scheme: A.scheme,
          host: A.host,
          port: A.port
        });
      case "file":
        return "null";
      default:
        return "null";
    }
  };
  ez6.basicURLParse = function (A, B = {}) {
    let Q = new SG(A, B.baseURL, B.encodingOverride, B.url, B.stateOverride);
    if (Q.failure) {
      return null;
    }
    return Q.url;
  };
  ez6.setTheUsername = function (A, B) {
    A.username = nS1(B, uF0);
  };
  ez6.setThePassword = function (A, B) {
    A.password = nS1(B, uF0);
  };
  ez6.serializeHost = mF0;
  ez6.cannotHaveAUsernamePasswordPort = az6;
  ez6.hasAnOpaquePath = $31;
  ez6.serializeInteger = function (A) {
    return String(A);
  };
  ez6.parseURL = function (A, B = {}) {
    return ez6.basicURLParse(A, {
      baseURL: B.baseURL,
      encodingOverride: B.encodingOverride
    });
  };
}