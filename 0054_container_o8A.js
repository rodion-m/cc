class o8A extends Jr1 {
    constructor(A) {
      super();
      this.options = A;
    }
    addKeyword(A, B) {
      if (A === "") {
        return;
      }
      this.openNode(B);
      this.addText(A);
      this.closeNode();
    }
    addText(A) {
      if (A === "") {
        return;
      }
      this.add(A);
    }
    addSublanguage(A, B) {
      let Q = A.root;
      Q.kind = B;
      Q.sublanguage = true;
      this.add(Q);
    }
    toHTML() {
      return new r8A(this, this.options).value();
    }
    finalize() {
      return true;
    }
  }