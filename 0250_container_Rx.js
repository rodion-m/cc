class Rx {
    constructor(A) {
      for (let B of Object.keys(A)) {
        this[B] = A[B];
      }
    }
    get firstChild() {
      let A = this.children;
      return A && A[0] || null;
    }
    get lastChild() {
      let A = this.children;
      return A && A[A.length - 1] || null;
    }
    get nodeType() {
      return we2[this.type] || we2.element;
    }
  }