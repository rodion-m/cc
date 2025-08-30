create() {
    if (this.isCreated || !this.docs.length) {
      return;
    }
    this.isCreated = true;
    if (UO(this.docs[0])) {
      this.docs.forEach((A, B) => {
        this._addString(A, B);
      });
    } else {
      this.docs.forEach((A, B) => {
        this._addObject(A, B);
      });
    }
    this.norm.clear();
  }