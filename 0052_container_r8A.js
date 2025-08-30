class r8A {
    constructor(A, B) {
      this.buffer = "";
      this.classPrefix = B.classPrefix;
      A.walk(this);
    }
    addText(A) {
      this.buffer += Ki(A);
    }
    openNode(A) {
      if (!c8A(A)) {
        return;
      }
      let B = A.kind;
      if (!A.sublanguage) {
        B = `${this.classPrefix}${B}`;
      }
      this.span(B);
    }
    closeNode(A) {
      if (!c8A(A)) {
        return;
      }
      this.buffer += S99;
    }
    value() {
      return this.buffer;
    }
    span(A) {
      this.buffer += `<span class="${A}">`;
    }
  }