class MJ {
  type;
  #A;
  #B;
  #Q = false;
  #Z = [];
  #G;
  #J;
  #Y;
  #F = false;
  #X;
  #V;
  #W = false;
  constructor(A, B, Q = {}) {
    this.type = A;
    if (A) {
      this.#B = true;
    }
    this.#G = B;
    this.#A = this.#G ? this.#G.#A : this;
    this.#X = this.#A === this ? Q : this.#A.#X;
    this.#Y = this.#A === this ? [] : this.#A.#Y;
    if (A === "!" && !this.#A.#F) {
      this.#Y.push(this);
    }
    this.#J = this.#G ? this.#G.#Z.length : 0;
  }
  get hasMagic() {
    if (this.#B !== undefined) {
      return this.#B;
    }
    for (let A of this.#Z) {
      if (typeof A === "string") {
        continue;
      }
      if (A.type || A.hasMagic) {
        return this.#B = true;
      }
    }
    return this.#B;
  }
  toString() {
    if (this.#V !== undefined) {
      return this.#V;
    }
    if (!this.type) {
      return this.#V = this.#Z.map(A => String(A)).join("");
    } else {
      return this.#V = this.type + "(" + this.#Z.map(A => String(A)).join("|") + ")";
    }
  }
  #U() {
    if (this !== this.#A) {
      throw new Error("should only call on root");
    }
    if (this.#F) {
      return this;
    }
    this.toString();
    this.#F = true;
    let A;
    while (A = this.#Y.pop()) {
      if (A.type !== "!") {
        continue;
      }
      let B = A;
      let Q = B.#G;
      while (Q) {
        for (let Z = B.#J + 1; !Q.type && Z < Q.#Z.length; Z++) {
          for (let G of A.#Z) {
            if (typeof G === "string") {
              throw new Error("string part in extglob AST??");
            }
            G.copyIn(Q.#Z[Z]);
          }
        }
        B = Q;
        Q = B.#G;
      }
    }
    return this;
  }
  push(...A) {
    for (let B of A) {
      if (B === "") {
        continue;
      }
      if (typeof B !== "string" && (!(B instanceof MJ) || B.#G !== this)) {
        throw new Error("invalid part: " + B);
      }
      this.#Z.push(B);
    }
  }
  toJSON() {
    let A = this.type === null ? this.#Z.slice().map(B => typeof B === "string" ? B : B.toJSON()) : [this.type, ...this.#Z.map(B => B.toJSON())];
    if (this.isStart() && !this.type) {
      A.unshift([]);
    }
    if (this.isEnd() && (this === this.#A || this.#A.#F && this.#G?.type === "!")) {
      A.push({});
    }
    return A;
  }
  isStart() {
    if (this.#A === this) {
      return true;
    }
    if (!this.#G?.isStart()) {
      return false;
    }
    if (this.#J === 0) {
      return true;
    }
    let A = this.#G;
    for (let B = 0; B < this.#J; B++) {
      let Q = A.#Z[B];
      if (!(Q instanceof MJ) || Q.type !== "!") {
        return false;
      }
    }
    return true;
  }
  isEnd() {
    if (this.#A === this) {
      return true;
    }
    if (this.#G?.type === "!") {
      return true;
    }
    if (!this.#G?.isEnd()) {
      return false;
    }
    if (!this.type) {
      return this.#G?.isEnd();
    }
    let A = this.#G ? this.#G.#Z.length : 0;
    return this.#J === A - 1;
  }
  copyIn(A) {
    if (typeof A === "string") {
      this.push(A);
    } else {
      this.push(A.clone(this));
    }
  }
  clone(A) {
    let B = new MJ(this.type, A);
    for (let Q of this.#Z) {
      B.copyIn(Q);
    }
    return B;
  }
  static #E(A, B, Q, Z) {
    let G = false;
    let Y = false;
    let I = -1;
    let W = false;
    if (B.type === null) {
      let K = Q;
      let H = "";
      while (K < A.length) {
        let z = A.charAt(K++);
        if (G || z === "\\") {
          G = !G;
          H += z;
          continue;
        }
        if (Y) {
          if (K === I + 1) {
            if (z === "^" || z === "!") {
              W = true;
            }
          } else if (z === "]" && (K !== I + 2 || !W)) {
            Y = false;
          }
          H += z;
          continue;
        } else if (z === "[") {
          Y = true;
          I = K;
          W = false;
          H += z;
          continue;
        }
        if (!Z.noext && m5A(z) && A.charAt(K) === "(") {
          B.push(H);
          H = "";
          let D = new MJ(z, B);
          K = MJ.#E(A, D, K, Z);
          B.push(D);
          continue;
        }
        H += z;
      }
      B.push(H);
      return K;
    }
    let J = Q + 1;
    let X = new MJ(null, B);
    let F = [];
    let V = "";
    while (J < A.length) {
      let K = A.charAt(J++);
      if (G || K === "\\") {
        G = !G;
        V += K;
        continue;
      }
      if (Y) {
        if (J === I + 1) {
          if (K === "^" || K === "!") {
            W = true;
          }
        } else if (K === "]" && (J !== I + 2 || !W)) {
          Y = false;
        }
        V += K;
        continue;
      } else if (K === "[") {
        Y = true;
        I = J;
        W = false;
        V += K;
        continue;
      }
      if (m5A(K) && A.charAt(J) === "(") {
        X.push(V);
        V = "";
        let H = new MJ(K, X);
        X.push(H);
        J = MJ.#E(A, H, J, Z);
        continue;
      }
      if (K === "|") {
        X.push(V);
        V = "";
        F.push(X);
        X = new MJ(null, B);
        continue;
      }
      if (K === ")") {
        if (V === "" && B.#Z.length === 0) {
          B.#W = true;
        }
        X.push(V);
        V = "";
        B.push(...F, X);
        return J;
      }
      V += K;
    }
    B.type = null;
    B.#B = undefined;
    B.#Z = [A.substring(Q - 1)];
    return J;
  }
  static fromGlob(A, B = {}) {
    let Q = new MJ(null, undefined, B);
    MJ.#E(A, Q, 0, B);
    return Q;
  }
  toMMPattern() {
    if (this !== this.#A) {
      return this.#A.toMMPattern();
    }
    let A = this.toString();
    let [B, Q, Z, G] = this.toRegExpSource();
    if (!Z && !this.#B && (!this.#X.nocase || !!this.#X.nocaseMagicOnly || A.toUpperCase() === A.toLowerCase())) {
      return Q;
    }
    let I = (this.#X.nocase ? "i" : "") + (G ? "u" : "");
    return Object.assign(new RegExp(`^${B}$`, I), {
      _src: B,
      _glob: A
    });
  }
  get options() {
    return this.#X;
  }
  toRegExpSource(A) {
    let B = A ?? !!this.#X.dot;
    if (this.#A === this) {
      this.#U();
    }
    if (!this.type) {
      let W = this.isStart() && this.isEnd();
      let J = this.#Z.map(K => {
        let [H, z, D, C] = typeof K === "string" ? MJ.#H(K, this.#B, W) : K.toRegExpSource(A);
        this.#B = this.#B || D;
        this.#Q = this.#Q || C;
        return H;
      }).join("");
      let X = "";
      if (this.isStart()) {
        if (typeof this.#Z[0] === "string") {
          if (this.#Z.length !== 1 || !gB9.has(this.#Z[0])) {
            let H = hB9;
            let z = B && H.has(J.charAt(0)) || J.startsWith("\\.") && H.has(J.charAt(2)) || J.startsWith("\\.\\.") && H.has(J.charAt(4));
            let D = !B && !A && H.has(J.charAt(0));
            X = z ? fB9 : D ? PH1 : "";
          }
        }
      }
      let F = "";
      if (this.isEnd() && this.#A.#F && this.#G?.type === "!") {
        F = "(?:$|\\/)";
      }
      return [X + J + F, z$(J), this.#B = !!this.#B, this.#Q];
    }
    let Q = this.type === "*" || this.type === "+";
    let Z = this.type === "!" ? "(?:(?!(?:" : "(?:";
    let G = this.#z(B);
    if (this.isStart() && this.isEnd() && !G && this.type !== "!") {
      let W = this.toString();
      this.#Z = [W];
      this.type = null;
      this.#B = undefined;
      return [W, z$(this.toString()), false, false];
    }
    let Y = !Q || A || B || !PH1 ? "" : this.#z(true);
    if (Y === G) {
      Y = "";
    }
    if (Y) {
      G = `(?:${G})(?:${Y})*?`;
    }
    let I = "";
    if (this.type === "!" && this.#W) {
      I = (this.isStart() && !B ? PH1 : "") + c5A;
    } else {
      let W = this.type === "!" ? "))" + (this.isStart() && !B && !A ? PH1 : "") + d5A + ")" : this.type === "@" ? ")" : this.type === "?" ? ")?" : this.type === "+" && Y ? ")" : this.type === "*" && Y ? ")?" : `)${this.type}`;
      I = Z + G + W;
    }
    return [I, z$(G), this.#B = !!this.#B, this.#Q];
  }
  #z(A) {
    return this.#Z.map(B => {
      if (typeof B === "string") {
        throw new Error("string type in extglob ast??");
      }
      let [Q, Z, G, Y] = B.toRegExpSource(A);
      this.#Q = this.#Q || Y;
      return Q;
    }).filter(B => !this.isStart() || !this.isEnd() || !!B).join("|");
  }
  static #H(A, B, Q = false) {
    let Z = false;
    let G = "";
    let Y = false;
    for (let I = 0; I < A.length; I++) {
      let W = A.charAt(I);
      if (Z) {
        Z = false;
        G += (uB9.has(W) ? "\\" : "") + W;
        continue;
      }
      if (W === "\\") {
        if (I === A.length - 1) {
          G += "\\\\";
        } else {
          Z = true;
        }
        continue;
      }
      if (W === "[") {
        let [J, X, F, V] = u5A(A, I);
        if (F) {
          G += J;
          Y = Y || X;
          I += F - 1;
          B = B || V;
          continue;
        }
      }
      if (W === "*") {
        if (Q && A === "*") {
          G += c5A;
        } else {
          G += d5A;
        }
        B = true;
        continue;
      }
      if (W === "?") {
        G += vs1;
        B = true;
        continue;
      }
      G += mB9(W);
    }
    return [G, z$(A), !!B, Y];
  }
}