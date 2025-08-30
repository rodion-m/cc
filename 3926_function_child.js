child(A, B) {
    if (A === "" || A === ".") {
      return this;
    }
    if (A === "..") {
      return this.parent || this;
    }
    let Q = this.children();
    let Z = this.nocase ? bH1(A) : qQ1(A);
    for (let W of Q) {
      if (W.#w === Z) {
        return W;
      }
    }
    let G = this.parent ? this.sep : "";
    let Y = this.#N ? this.#N + G + A : undefined;
    let I = this.newChild(A, KC, {
      ...B,
      parent: this,
      fullpath: Y
    });
    if (!this.canReaddir()) {
      I.#I |= U$;
    }
    Q.push(I);
    return I;
  }