copyIn(A) {
    if (typeof A === "string") {
      this.push(A);
    } else {
      this.push(A.clone(this));
    }
  }