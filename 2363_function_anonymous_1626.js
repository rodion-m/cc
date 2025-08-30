(je8, zt2) => {
  var HM6 = DM();
  class Ht2 extends HM6 {
    constructor(A) {
      super(A);
      this.preprocessor = A;
      this.isEol = false;
      this.lineStartPos = 0;
      this.droppedBufferSize = 0;
      this.offset = 0;
      this.col = 0;
      this.line = 1;
    }
    _getOverriddenMethods(A, B) {
      return {
        advance() {
          let Q = this.pos + 1;
          let Z = this.html[Q];
          if (A.isEol) {
            A.isEol = false;
            A.line++;
            A.lineStartPos = Q;
          }
          if (Z === `
` || Z === "\r" && this.html[Q + 1] !== `
`) {
            A.isEol = true;
          }
          A.col = Q - A.lineStartPos + 1;
          A.offset = A.droppedBufferSize + Q;
          return B.advance.call(this);
        },
        retreat() {
          B.retreat.call(this);
          A.isEol = false;
          A.col = this.pos - A.lineStartPos + 1;
        },
        dropParsedChunk() {
          let Q = this.pos;
          B.dropParsedChunk.call(this);
          let Z = Q - this.pos;
          A.lineStartPos -= Z;
          A.droppedBufferSize += Z;
          A.offset = A.droppedBufferSize + this.pos;
        }
      };
    }
  }
  zt2.exports = Ht2;
}