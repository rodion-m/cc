(ye8, Ut2) => {
  var Dt2 = DM();
  var MH0 = ZZ1();
  var zM6 = LH0();
  class Ct2 extends Dt2 {
    constructor(A) {
      super(A);
      this.tokenizer = A;
      this.posTracker = Dt2.install(A.preprocessor, zM6);
      this.currentAttrLocation = null;
      this.ctLoc = null;
    }
    _getCurrentLocation() {
      return {
        startLine: this.posTracker.line,
        startCol: this.posTracker.col,
        startOffset: this.posTracker.offset,
        endLine: -1,
        endCol: -1,
        endOffset: -1
      };
    }
    _attachCurrentAttrLocationInfo() {
      this.currentAttrLocation.endLine = this.posTracker.line;
      this.currentAttrLocation.endCol = this.posTracker.col;
      this.currentAttrLocation.endOffset = this.posTracker.offset;
      let A = this.tokenizer.currentToken;
      let B = this.tokenizer.currentAttr;
      if (!A.location.attrs) {
        A.location.attrs = Object.create(null);
      }
      A.location.attrs[B.name] = this.currentAttrLocation;
    }
    _getOverriddenMethods(A, B) {
      let Q = {
        _createStartTagToken() {
          B._createStartTagToken.call(this);
          this.currentToken.location = A.ctLoc;
        },
        _createEndTagToken() {
          B._createEndTagToken.call(this);
          this.currentToken.location = A.ctLoc;
        },
        _createCommentToken() {
          B._createCommentToken.call(this);
          this.currentToken.location = A.ctLoc;
        },
        _createDoctypeToken(Z) {
          B._createDoctypeToken.call(this, Z);
          this.currentToken.location = A.ctLoc;
        },
        _createCharacterToken(Z, G) {
          B._createCharacterToken.call(this, Z, G);
          this.currentCharacterToken.location = A.ctLoc;
        },
        _createEOFToken() {
          B._createEOFToken.call(this);
          this.currentToken.location = A._getCurrentLocation();
        },
        _createAttr(Z) {
          B._createAttr.call(this, Z);
          A.currentAttrLocation = A._getCurrentLocation();
        },
        _leaveAttrName(Z) {
          B._leaveAttrName.call(this, Z);
          A._attachCurrentAttrLocationInfo();
        },
        _leaveAttrValue(Z) {
          B._leaveAttrValue.call(this, Z);
          A._attachCurrentAttrLocationInfo();
        },
        _emitCurrentToken() {
          let Z = this.currentToken.location;
          if (this.currentCharacterToken) {
            this.currentCharacterToken.location.endLine = Z.startLine;
            this.currentCharacterToken.location.endCol = Z.startCol;
            this.currentCharacterToken.location.endOffset = Z.startOffset;
          }
          if (this.currentToken.type === MH0.EOF_TOKEN) {
            Z.endLine = Z.startLine;
            Z.endCol = Z.startCol;
            Z.endOffset = Z.startOffset;
          } else {
            Z.endLine = A.posTracker.line;
            Z.endCol = A.posTracker.col + 1;
            Z.endOffset = A.posTracker.offset + 1;
          }
          B._emitCurrentToken.call(this);
        },
        _emitCurrentCharacterToken() {
          let Z = this.currentCharacterToken && this.currentCharacterToken.location;
          if (Z && Z.endOffset === -1) {
            Z.endLine = A.posTracker.line;
            Z.endCol = A.posTracker.col;
            Z.endOffset = A.posTracker.offset;
          }
          B._emitCurrentCharacterToken.call(this);
        }
      };
      Object.keys(MH0.MODE).forEach(Z => {
        let G = MH0.MODE[Z];
        Q[G] = function (Y) {
          A.ctLoc = A._getCurrentLocation();
          B[G].call(this, Y);
        };
      });
      return Q;
    }
  }
  Ut2.exports = Ct2;
}