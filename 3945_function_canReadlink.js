canReadlink() {
    if (this.#$) {
      return true;
    }
    if (!this.parent) {
      return false;
    }
    let A = this.#I & VC;
    return (A === KC || A === of) && !(this.#I & vH1) && !(this.#I & U$);
  }