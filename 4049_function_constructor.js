constructor(A, B) {
    this.opts = A;
    this.follow = !!A.follow;
    this.dot = !!A.dot;
    this.hasWalkedCache = B ? B.copy() : new ss1();
  }