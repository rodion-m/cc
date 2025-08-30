(vf8, jS2) => {
  var mo = LS2();
  var lz = qW0();
  var SS2 = ["keyword", "gray", "hex"];
  var NW0 = {};
  for (let A of Object.keys(lz)) {
    NW0[[...lz[A].labels].sort().join("")] = A;
  }
  var cR1 = {};
  function vW(A, B) {
    if (!(this instanceof vW)) {
      return new vW(A, B);
    }
    if (B && B in SS2) {
      B = null;
    }
    if (B && !(B in lz)) {
      throw new Error("Unknown model: " + B);
    }
    let Q;
    let Z;
    if (A == null) {
      this.model = "rgb";
      this.color = [0, 0, 0];
      this.valpha = 1;
    } else if (A instanceof vW) {
      this.model = A.model;
      this.color = [...A.color];
      this.valpha = A.valpha;
    } else if (typeof A === "string") {
      let G = mo.get(A);
      if (G === null) {
        throw new Error("Unable to parse color from string: " + A);
      }
      this.model = G.model;
      Z = lz[this.model].channels;
      this.color = G.value.slice(0, Z);
      this.valpha = typeof G.value[Z] === "number" ? G.value[Z] : 1;
    } else if (A.length > 0) {
      this.model = B || "rgb";
      Z = lz[this.model].channels;
      let G = Array.prototype.slice.call(A, 0, Z);
      this.color = LW0(G, Z);
      this.valpha = typeof A[Z] === "number" ? A[Z] : 1;
    } else if (typeof A === "number") {
      this.model = "rgb";
      this.color = [A >> 16 & 255, A >> 8 & 255, A & 255];
      this.valpha = 1;
    } else {
      this.valpha = 1;
      let G = Object.keys(A);
      if ("alpha" in A) {
        G.splice(G.indexOf("alpha"), 1);
        this.valpha = typeof A.alpha === "number" ? A.alpha : 0;
      }
      let Y = G.sort().join("");
      if (!(Y in NW0)) {
        throw new Error("Unable to parse color from object: " + JSON.stringify(A));
      }
      this.model = NW0[Y];
      let {
        labels: I
      } = lz[this.model];
      let W = [];
      for (Q = 0; Q < I.length; Q++) {
        W.push(A[I[Q]]);
      }
      this.color = LW0(W);
    }
    if (cR1[this.model]) {
      Z = lz[this.model].channels;
      for (Q = 0; Q < Z; Q++) {
        let G = cR1[this.model][Q];
        if (G) {
          this.color[Q] = G(this.color[Q]);
        }
      }
    }
    this.valpha = Math.max(0, Math.min(1, this.valpha));
    if (Object.freeze) {
      Object.freeze(this);
    }
  }
  vW.prototype = {
    toString() {
      return this.string();
    },
    toJSON() {
      return this[this.model]();
    },
    string(A) {
      let B = this.model in mo.to ? this : this.rgb();
      B = B.round(typeof A === "number" ? A : 1);
      let Q = B.valpha === 1 ? B.color : [...B.color, this.valpha];
      return mo.to[B.model](Q);
    },
    percentString(A) {
      let B = this.rgb().round(typeof A === "number" ? A : 1);
      let Q = B.valpha === 1 ? B.color : [...B.color, this.valpha];
      return mo.to.rgb.percent(Q);
    },
    array() {
      if (this.valpha === 1) {
        return [...this.color];
      } else {
        return [...this.color, this.valpha];
      }
    },
    object() {
      let A = {};
      let {
        channels: B
      } = lz[this.model];
      let {
        labels: Q
      } = lz[this.model];
      for (let Z = 0; Z < B; Z++) {
        A[Q[Z]] = this.color[Z];
      }
      if (this.valpha !== 1) {
        A.alpha = this.valpha;
      }
      return A;
    },
    unitArray() {
      let A = this.rgb().color;
      A[0] /= 255;
      A[1] /= 255;
      A[2] /= 255;
      if (this.valpha !== 1) {
        A.push(this.valpha);
      }
      return A;
    },
    unitObject() {
      let A = this.rgb().object();
      A.r /= 255;
      A.g /= 255;
      A.b /= 255;
      if (this.valpha !== 1) {
        A.alpha = this.valpha;
      }
      return A;
    },
    round(A) {
      A = Math.max(A || 0, 0);
      return new vW([...this.color.map(fA6(A)), this.valpha], this.model);
    },
    alpha(A) {
      if (A !== undefined) {
        return new vW([...this.color, Math.max(0, Math.min(1, A))], this.model);
      }
      return this.valpha;
    },
    red: TG("rgb", 0, uI(255)),
    green: TG("rgb", 1, uI(255)),
    blue: TG("rgb", 2, uI(255)),
    hue: TG(["hsl", "hsv", "hsl", "hwb", "hcg"], 0, A => (A % 360 + 360) % 360),
    saturationl: TG("hsl", 1, uI(100)),
    lightness: TG("hsl", 2, uI(100)),
    saturationv: TG("hsv", 1, uI(100)),
    value: TG("hsv", 2, uI(100)),
    chroma: TG("hcg", 1, uI(100)),
    gray: TG("hcg", 2, uI(100)),
    white: TG("hwb", 1, uI(100)),
    wblack: TG("hwb", 2, uI(100)),
    cyan: TG("cmyk", 0, uI(100)),
    magenta: TG("cmyk", 1, uI(100)),
    yellow: TG("cmyk", 2, uI(100)),
    black: TG("cmyk", 3, uI(100)),
    x: TG("xyz", 0, uI(95.047)),
    y: TG("xyz", 1, uI(100)),
    z: TG("xyz", 2, uI(108.833)),
    l: TG("lab", 0, uI(100)),
    a: TG("lab", 1),
    b: TG("lab", 2),
    keyword(A) {
      if (A !== undefined) {
        return new vW(A);
      }
      return lz[this.model].keyword(this.color);
    },
    hex(A) {
      if (A !== undefined) {
        return new vW(A);
      }
      return mo.to.hex(this.rgb().round().color);
    },
    hexa(A) {
      if (A !== undefined) {
        return new vW(A);
      }
      let B = this.rgb().round().color;
      let Q = Math.round(this.valpha * 255).toString(16).toUpperCase();
      if (Q.length === 1) {
        Q = "0" + Q;
      }
      return mo.to.hex(B) + Q;
    },
    rgbNumber() {
      let A = this.rgb().color;
      return (A[0] & 255) << 16 | (A[1] & 255) << 8 | A[2] & 255;
    },
    luminosity() {
      let A = this.rgb().color;
      let B = [];
      for (let [Q, Z] of A.entries()) {
        let G = Z / 255;
        B[Q] = G <= 0.04045 ? G / 12.92 : ((G + 0.055) / 1.055) ** 2.4;
      }
      return B[0] * 0.2126 + B[1] * 0.7152 + B[2] * 0.0722;
    },
    contrast(A) {
      let B = this.luminosity();
      let Q = A.luminosity();
      if (B > Q) {
        return (B + 0.05) / (Q + 0.05);
      }
      return (Q + 0.05) / (B + 0.05);
    },
    level(A) {
      let B = this.contrast(A);
      if (B >= 7) {
        return "AAA";
      }
      if (B >= 4.5) {
        return "AA";
      } else {
        return "";
      }
    },
    isDark() {
      let A = this.rgb().color;
      return (A[0] * 2126 + A[1] * 7152 + A[2] * 722) / 10000 < 128;
    },
    isLight() {
      return !this.isDark();
    },
    negate() {
      let A = this.rgb();
      for (let B = 0; B < 3; B++) {
        A.color[B] = 255 - A.color[B];
      }
      return A;
    },
    lighten(A) {
      let B = this.hsl();
      B.color[2] += B.color[2] * A;
      return B;
    },
    darken(A) {
      let B = this.hsl();
      B.color[2] -= B.color[2] * A;
      return B;
    },
    saturate(A) {
      let B = this.hsl();
      B.color[1] += B.color[1] * A;
      return B;
    },
    desaturate(A) {
      let B = this.hsl();
      B.color[1] -= B.color[1] * A;
      return B;
    },
    whiten(A) {
      let B = this.hwb();
      B.color[1] += B.color[1] * A;
      return B;
    },
    blacken(A) {
      let B = this.hwb();
      B.color[2] += B.color[2] * A;
      return B;
    },
    grayscale() {
      let A = this.rgb().color;
      let B = A[0] * 0.3 + A[1] * 0.59 + A[2] * 0.11;
      return vW.rgb(B, B, B);
    },
    fade(A) {
      return this.alpha(this.valpha - this.valpha * A);
    },
    opaquer(A) {
      return this.alpha(this.valpha + this.valpha * A);
    },
    rotate(A) {
      let B = this.hsl();
      let Q = B.color[0];
      Q = (Q + A) % 360;
      Q = Q < 0 ? 360 + Q : Q;
      B.color[0] = Q;
      return B;
    },
    mix(A, B) {
      if (!A || !A.rgb) {
        throw new Error("Argument to \"mix\" was not a Color instance, but rather an instance of " + typeof A);
      }
      let Q = A.rgb();
      let Z = this.rgb();
      let G = B === undefined ? 0.5 : B;
      let Y = G * 2 - 1;
      let I = Q.alpha() - Z.alpha();
      let W = ((Y * I === -1 ? Y : (Y + I) / (1 + Y * I)) + 1) / 2;
      let J = 1 - W;
      return vW.rgb(W * Q.red() + J * Z.red(), W * Q.green() + J * Z.green(), W * Q.blue() + J * Z.blue(), Q.alpha() * G + Z.alpha() * (1 - G));
    }
  };
  for (let A of Object.keys(lz)) {
    if (SS2.includes(A)) {
      continue;
    }
    let {
      channels: B
    } = lz[A];
    vW.prototype[A] = function (...Q) {
      if (this.model === A) {
        return new vW(this);
      }
      if (Q.length > 0) {
        return new vW(Q, A);
      }
      return new vW([...hA6(lz[this.model][A].raw(this.color)), this.valpha], A);
    };
    vW[A] = function (...Q) {
      let Z = Q[0];
      if (typeof Z === "number") {
        Z = LW0(Q, B);
      }
      return new vW(Z, A);
    };
  }
  function bA6(A, B) {
    return Number(A.toFixed(B));
  }
  function fA6(A) {
    return function (B) {
      return bA6(B, A);
    };
  }
  function TG(A, B, Q) {
    A = Array.isArray(A) ? A : [A];
    for (let Z of A) {
      (cR1[Z] ||= [])[B] = Q;
    }
    A = A[0];
    return function (Z) {
      let G;
      if (Z !== undefined) {
        if (Q) {
          Z = Q(Z);
        }
        G = this[A]();
        G.color[B] = Z;
        return G;
      }
      G = this[A]().color[B];
      if (Q) {
        G = Q(G);
      }
      return G;
    };
  }
  function uI(A) {
    return function (B) {
      return Math.max(0, Math.min(A, B));
    };
  }
  function hA6(A) {
    if (Array.isArray(A)) {
      return A;
    } else {
      return [A];
    }
  }
  function LW0(A, B) {
    for (let Q = 0; Q < B; Q++) {
      if (typeof A[Q] !== "number") {
        A[Q] = 0;
      }
    }
    return A;
  }
  jS2.exports = vW;
}