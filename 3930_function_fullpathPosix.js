fullpathPosix() {
    if (this.#D !== undefined) {
      return this.#D;
    }
    if (this.sep === "/") {
      return this.#D = this.fullpath();
    }
    if (!this.parent) {
      let Z = this.fullpath().replace(/\\/g, "/");
      if (/^[a-z]:\//i.test(Z)) {
        return this.#D = `//?/${Z}`;
      } else {
        return this.#D = Z;
      }
    }
    let A = this.parent;
    let B = A.fullpathPosix();
    let Q = B + (!B || !A.parent ? "" : "/") + this.name;
    return this.#D = Q;
  }