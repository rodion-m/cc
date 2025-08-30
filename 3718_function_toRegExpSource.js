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