lex(A) {
    A = A.replace(CV.carriageReturn, `
`);
    this.blockTokens(A, this.tokens);
    for (let B = 0; B < this.inlineQueue.length; B++) {
      let Q = this.inlineQueue[B];
      this.inlineTokens(Q.src, Q.tokens);
    }
    this.inlineQueue = [];
    return this.tokens;
  }