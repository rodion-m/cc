(qe8, oo2) => {
  var Ye = nj1();
  var $H0 = aj1();
  var pu = Ye.CODE_POINTS;
  class ro2 {
    constructor() {
      this.html = null;
      this.pos = -1;
      this.lastGapPos = -1;
      this.lastCharPos = -1;
      this.gapStack = [];
      this.skipNextNewLine = false;
      this.lastChunkWritten = false;
      this.endOfChunkHit = false;
      this.bufferWaterline = 65536;
    }
    _err() {}
    _addGap() {
      this.gapStack.push(this.lastGapPos);
      this.lastGapPos = this.pos;
    }
    _processSurrogate(A) {
      if (this.pos !== this.lastCharPos) {
        let B = this.html.charCodeAt(this.pos + 1);
        if (Ye.isSurrogatePair(B)) {
          this.pos++;
          this._addGap();
          return Ye.getSurrogatePairCodePoint(A, B);
        }
      } else if (!this.lastChunkWritten) {
        this.endOfChunkHit = true;
        return pu.EOF;
      }
      this._err($H0.surrogateInInputStream);
      return A;
    }
    dropParsedChunk() {
      if (this.pos > this.bufferWaterline) {
        this.lastCharPos -= this.pos;
        this.html = this.html.substring(this.pos);
        this.pos = 0;
        this.lastGapPos = -1;
        this.gapStack = [];
      }
    }
    write(A, B) {
      if (this.html) {
        this.html += A;
      } else {
        this.html = A;
      }
      this.lastCharPos = this.html.length - 1;
      this.endOfChunkHit = false;
      this.lastChunkWritten = B;
    }
    insertHtmlAtCurrentPos(A) {
      this.html = this.html.substring(0, this.pos + 1) + A + this.html.substring(this.pos + 1, this.html.length);
      this.lastCharPos = this.html.length - 1;
      this.endOfChunkHit = false;
    }
    advance() {
      this.pos++;
      if (this.pos > this.lastCharPos) {
        this.endOfChunkHit = !this.lastChunkWritten;
        return pu.EOF;
      }
      let A = this.html.charCodeAt(this.pos);
      if (this.skipNextNewLine && A === pu.LINE_FEED) {
        this.skipNextNewLine = false;
        this._addGap();
        return this.advance();
      }
      if (A === pu.CARRIAGE_RETURN) {
        this.skipNextNewLine = true;
        return pu.LINE_FEED;
      }
      this.skipNextNewLine = false;
      if (Ye.isSurrogate(A)) {
        A = this._processSurrogate(A);
      }
      if ((!(A > 31) || !(A < 127)) && A !== pu.LINE_FEED && A !== pu.CARRIAGE_RETURN && (!(A > 159) || !(A < 64976))) {
        this._checkForProblematicCharacters(A);
      }
      return A;
    }
    _checkForProblematicCharacters(A) {
      if (Ye.isControlCodePoint(A)) {
        this._err($H0.controlCharacterInInputStream);
      } else if (Ye.isUndefinedCodePoint(A)) {
        this._err($H0.noncharacterInInputStream);
      }
    }
    retreat() {
      if (this.pos === this.lastGapPos) {
        this.lastGapPos = this.gapStack.pop();
        this.pos--;
      }
      this.pos--;
    }
  }
  oo2.exports = ro2;
}