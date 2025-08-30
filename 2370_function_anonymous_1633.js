(fe8, vt2) => {
  var RM6 = oj1();
  var TM6 = kt2();
  var PM6 = OH0();
  var _t2 = DM();
  class xt2 extends RM6 {
    constructor(A, B) {
      super(A, B);
      this.opts = B;
      this.ctLoc = null;
      this.locBeforeToken = false;
    }
    _setErrorLocation(A) {
      if (this.ctLoc) {
        A.startLine = this.ctLoc.startLine;
        A.startCol = this.ctLoc.startCol;
        A.startOffset = this.ctLoc.startOffset;
        A.endLine = this.locBeforeToken ? this.ctLoc.startLine : this.ctLoc.endLine;
        A.endCol = this.locBeforeToken ? this.ctLoc.startCol : this.ctLoc.endCol;
        A.endOffset = this.locBeforeToken ? this.ctLoc.startOffset : this.ctLoc.endOffset;
      }
    }
    _getOverriddenMethods(A, B) {
      return {
        _bootstrap(Q, Z) {
          B._bootstrap.call(this, Q, Z);
          _t2.install(this.tokenizer, TM6, A.opts);
          _t2.install(this.tokenizer, PM6);
        },
        _processInputToken(Q) {
          A.ctLoc = Q.location;
          B._processInputToken.call(this, Q);
        },
        _err(Q, Z) {
          A.locBeforeToken = Z && Z.beforeToken;
          A._reportError(Q);
        }
      };
    }
  }
  vt2.exports = xt2;
}