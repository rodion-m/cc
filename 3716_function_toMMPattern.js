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