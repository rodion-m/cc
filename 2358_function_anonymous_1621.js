(Le8, Gt2) => {
  var YM6 = to2();
  var z7 = nj1();
  var au = At2();
  var NA = aj1();
  var K0 = z7.CODE_POINTS;
  var iu = z7.CODE_POINT_SEQUENCES;
  var IM6 = {
    128: 8364,
    130: 8218,
    131: 402,
    132: 8222,
    133: 8230,
    134: 8224,
    135: 8225,
    136: 710,
    137: 8240,
    138: 352,
    139: 8249,
    140: 338,
    142: 381,
    145: 8216,
    146: 8217,
    147: 8220,
    148: 8221,
    149: 8226,
    150: 8211,
    151: 8212,
    152: 732,
    153: 8482,
    154: 353,
    155: 8250,
    156: 339,
    158: 382,
    159: 376
  };
  function b3(A) {
    return A === K0.SPACE || A === K0.LINE_FEED || A === K0.TABULATION || A === K0.FORM_FEED;
  }
  function QZ1(A) {
    return A >= K0.DIGIT_0 && A <= K0.DIGIT_9;
  }
  function Mw(A) {
    return A >= K0.LATIN_CAPITAL_A && A <= K0.LATIN_CAPITAL_Z;
  }
  function nu(A) {
    return A >= K0.LATIN_SMALL_A && A <= K0.LATIN_SMALL_Z;
  }
  function Nx(A) {
    return nu(A) || Mw(A);
  }
  function wH0(A) {
    return Nx(A) || QZ1(A);
  }
  function Qt2(A) {
    return A >= K0.LATIN_CAPITAL_A && A <= K0.LATIN_CAPITAL_F;
  }
  function Zt2(A) {
    return A >= K0.LATIN_SMALL_A && A <= K0.LATIN_SMALL_F;
  }
  function WM6(A) {
    return QZ1(A) || Qt2(A) || Zt2(A);
  }
  function sj1(A) {
    return A + 32;
  }
  function jG(A) {
    if (A <= 65535) {
      return String.fromCharCode(A);
    }
    A -= 65536;
    return String.fromCharCode(A >>> 10 & 1023 | 55296) + String.fromCharCode(A & 1023 | 56320);
  }
  function qx(A) {
    return String.fromCharCode(sj1(A));
  }
  function Bt2(A, B) {
    let Q = au[++A];
    let Z = ++A;
    let G = Z + Q - 1;
    while (Z <= G) {
      let Y = Z + G >>> 1;
      let I = au[Y];
      if (I < B) {
        Z = Y + 1;
      } else if (I > B) {
        G = Y - 1;
      } else {
        return au[Y + Q];
      }
    }
    return -1;
  }
  class Y3 {
    constructor() {
      this.preprocessor = new YM6();
      this.tokenQueue = [];
      this.allowCDATA = false;
      this.state = "DATA_STATE";
      this.returnState = "";
      this.charRefCode = -1;
      this.tempBuff = [];
      this.lastStartTagName = "";
      this.consumedAfterSnapshot = -1;
      this.active = false;
      this.currentCharacterToken = null;
      this.currentToken = null;
      this.currentAttr = null;
    }
    _err() {}
    _errOnNextCodePoint(A) {
      this._consume();
      this._err(A);
      this._unconsume();
    }
    getNextToken() {
      while (!this.tokenQueue.length && this.active) {
        this.consumedAfterSnapshot = 0;
        let A = this._consume();
        if (!this._ensureHibernation()) {
          this[this.state](A);
        }
      }
      return this.tokenQueue.shift();
    }
    write(A, B) {
      this.active = true;
      this.preprocessor.write(A, B);
    }
    insertHtmlAtCurrentPos(A) {
      this.active = true;
      this.preprocessor.insertHtmlAtCurrentPos(A);
    }
    _ensureHibernation() {
      if (this.preprocessor.endOfChunkHit) {
        for (; this.consumedAfterSnapshot > 0; this.consumedAfterSnapshot--) {
          this.preprocessor.retreat();
        }
        this.active = false;
        this.tokenQueue.push({
          type: Y3.HIBERNATION_TOKEN
        });
        return true;
      }
      return false;
    }
    _consume() {
      this.consumedAfterSnapshot++;
      return this.preprocessor.advance();
    }
    _unconsume() {
      this.consumedAfterSnapshot--;
      this.preprocessor.retreat();
    }
    _reconsumeInState(A) {
      this.state = A;
      this._unconsume();
    }
    _consumeSequenceIfMatch(A, B, Q) {
      let Z = 0;
      let G = true;
      let Y = A.length;
      let I = 0;
      let W = B;
      let J = undefined;
      for (; I < Y; I++) {
        if (I > 0) {
          W = this._consume();
          Z++;
        }
        if (W === K0.EOF) {
          G = false;
          break;
        }
        J = A[I];
        if (W !== J && (Q || W !== sj1(J))) {
          G = false;
          break;
        }
      }
      if (!G) {
        while (Z--) {
          this._unconsume();
        }
      }
      return G;
    }
    _isTempBufferEqualToScriptString() {
      if (this.tempBuff.length !== iu.SCRIPT_STRING.length) {
        return false;
      }
      for (let A = 0; A < this.tempBuff.length; A++) {
        if (this.tempBuff[A] !== iu.SCRIPT_STRING[A]) {
          return false;
        }
      }
      return true;
    }
    _createStartTagToken() {
      this.currentToken = {
        type: Y3.START_TAG_TOKEN,
        tagName: "",
        selfClosing: false,
        ackSelfClosing: false,
        attrs: []
      };
    }
    _createEndTagToken() {
      this.currentToken = {
        type: Y3.END_TAG_TOKEN,
        tagName: "",
        selfClosing: false,
        attrs: []
      };
    }
    _createCommentToken() {
      this.currentToken = {
        type: Y3.COMMENT_TOKEN,
        data: ""
      };
    }
    _createDoctypeToken(A) {
      this.currentToken = {
        type: Y3.DOCTYPE_TOKEN,
        name: A,
        forceQuirks: false,
        publicId: null,
        systemId: null
      };
    }
    _createCharacterToken(A, B) {
      this.currentCharacterToken = {
        type: A,
        chars: B
      };
    }
    _createEOFToken() {
      this.currentToken = {
        type: Y3.EOF_TOKEN
      };
    }
    _createAttr(A) {
      this.currentAttr = {
        name: A,
        value: ""
      };
    }
    _leaveAttrName(A) {
      if (Y3.getTokenAttr(this.currentToken, this.currentAttr.name) === null) {
        this.currentToken.attrs.push(this.currentAttr);
      } else {
        this._err(NA.duplicateAttribute);
      }
      this.state = A;
    }
    _leaveAttrValue(A) {
      this.state = A;
    }
    _emitCurrentToken() {
      this._emitCurrentCharacterToken();
      let A = this.currentToken;
      this.currentToken = null;
      if (A.type === Y3.START_TAG_TOKEN) {
        this.lastStartTagName = A.tagName;
      } else if (A.type === Y3.END_TAG_TOKEN) {
        if (A.attrs.length > 0) {
          this._err(NA.endTagWithAttributes);
        }
        if (A.selfClosing) {
          this._err(NA.endTagWithTrailingSolidus);
        }
      }
      this.tokenQueue.push(A);
    }
    _emitCurrentCharacterToken() {
      if (this.currentCharacterToken) {
        this.tokenQueue.push(this.currentCharacterToken);
        this.currentCharacterToken = null;
      }
    }
    _emitEOFToken() {
      this._createEOFToken();
      this._emitCurrentToken();
    }
    _appendCharToCurrentCharacterToken(A, B) {
      if (this.currentCharacterToken && this.currentCharacterToken.type !== A) {
        this._emitCurrentCharacterToken();
      }
      if (this.currentCharacterToken) {
        this.currentCharacterToken.chars += B;
      } else {
        this._createCharacterToken(A, B);
      }
    }
    _emitCodePoint(A) {
      let B = Y3.CHARACTER_TOKEN;
      if (b3(A)) {
        B = Y3.WHITESPACE_CHARACTER_TOKEN;
      } else if (A === K0.NULL) {
        B = Y3.NULL_CHARACTER_TOKEN;
      }
      this._appendCharToCurrentCharacterToken(B, jG(A));
    }
    _emitSeveralCodePoints(A) {
      for (let B = 0; B < A.length; B++) {
        this._emitCodePoint(A[B]);
      }
    }
    _emitChars(A) {
      this._appendCharToCurrentCharacterToken(Y3.CHARACTER_TOKEN, A);
    }
    _matchNamedCharacterReference(A) {
      let B = null;
      let Q = 1;
      let Z = Bt2(0, A);
      this.tempBuff.push(A);
      while (Z > -1) {
        let G = au[Z];
        let Y = G < 7;
        if (Y && G & 1) {
          B = G & 2 ? [au[++Z], au[++Z]] : [au[++Z]];
          Q = 0;
        }
        let W = this._consume();
        this.tempBuff.push(W);
        Q++;
        if (W === K0.EOF) {
          break;
        }
        if (Y) {
          Z = G & 4 ? Bt2(Z, W) : -1;
        } else {
          Z = W === G ? ++Z : -1;
        }
      }
      while (Q--) {
        this.tempBuff.pop();
        this._unconsume();
      }
      return B;
    }
    _isCharacterReferenceInAttribute() {
      return this.returnState === "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE" || this.returnState === "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE" || this.returnState === "ATTRIBUTE_VALUE_UNQUOTED_STATE";
    }
    _isCharacterReferenceAttributeQuirk(A) {
      if (!A && this._isCharacterReferenceInAttribute()) {
        let B = this._consume();
        this._unconsume();
        return B === K0.EQUALS_SIGN || wH0(B);
      }
      return false;
    }
    _flushCodePointsConsumedAsCharacterReference() {
      if (this._isCharacterReferenceInAttribute()) {
        for (let A = 0; A < this.tempBuff.length; A++) {
          this.currentAttr.value += jG(this.tempBuff[A]);
        }
      } else {
        this._emitSeveralCodePoints(this.tempBuff);
      }
      this.tempBuff = [];
    }
    DATA_STATE(A) {
      this.preprocessor.dropParsedChunk();
      if (A === K0.LESS_THAN_SIGN) {
        this.state = "TAG_OPEN_STATE";
      } else if (A === K0.AMPERSAND) {
        this.returnState = "DATA_STATE";
        this.state = "CHARACTER_REFERENCE_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitCodePoint(A);
      } else if (A === K0.EOF) {
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    RCDATA_STATE(A) {
      this.preprocessor.dropParsedChunk();
      if (A === K0.AMPERSAND) {
        this.returnState = "RCDATA_STATE";
        this.state = "CHARACTER_REFERENCE_STATE";
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "RCDATA_LESS_THAN_SIGN_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    RAWTEXT_STATE(A) {
      this.preprocessor.dropParsedChunk();
      if (A === K0.LESS_THAN_SIGN) {
        this.state = "RAWTEXT_LESS_THAN_SIGN_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_STATE(A) {
      this.preprocessor.dropParsedChunk();
      if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_LESS_THAN_SIGN_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    PLAINTEXT_STATE(A) {
      this.preprocessor.dropParsedChunk();
      if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    TAG_OPEN_STATE(A) {
      if (A === K0.EXCLAMATION_MARK) {
        this.state = "MARKUP_DECLARATION_OPEN_STATE";
      } else if (A === K0.SOLIDUS) {
        this.state = "END_TAG_OPEN_STATE";
      } else if (Nx(A)) {
        this._createStartTagToken();
        this._reconsumeInState("TAG_NAME_STATE");
      } else if (A === K0.QUESTION_MARK) {
        this._err(NA.unexpectedQuestionMarkInsteadOfTagName);
        this._createCommentToken();
        this._reconsumeInState("BOGUS_COMMENT_STATE");
      } else if (A === K0.EOF) {
        this._err(NA.eofBeforeTagName);
        this._emitChars("<");
        this._emitEOFToken();
      } else {
        this._err(NA.invalidFirstCharacterOfTagName);
        this._emitChars("<");
        this._reconsumeInState("DATA_STATE");
      }
    }
    END_TAG_OPEN_STATE(A) {
      if (Nx(A)) {
        this._createEndTagToken();
        this._reconsumeInState("TAG_NAME_STATE");
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingEndTagName);
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofBeforeTagName);
        this._emitChars("</");
        this._emitEOFToken();
      } else {
        this._err(NA.invalidFirstCharacterOfTagName);
        this._createCommentToken();
        this._reconsumeInState("BOGUS_COMMENT_STATE");
      }
    }
    TAG_NAME_STATE(A) {
      if (b3(A)) {
        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
      } else if (A === K0.SOLIDUS) {
        this.state = "SELF_CLOSING_START_TAG_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (Mw(A)) {
        this.currentToken.tagName += qx(A);
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.tagName += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this.currentToken.tagName += jG(A);
      }
    }
    RCDATA_LESS_THAN_SIGN_STATE(A) {
      if (A === K0.SOLIDUS) {
        this.tempBuff = [];
        this.state = "RCDATA_END_TAG_OPEN_STATE";
      } else {
        this._emitChars("<");
        this._reconsumeInState("RCDATA_STATE");
      }
    }
    RCDATA_END_TAG_OPEN_STATE(A) {
      if (Nx(A)) {
        this._createEndTagToken();
        this._reconsumeInState("RCDATA_END_TAG_NAME_STATE");
      } else {
        this._emitChars("</");
        this._reconsumeInState("RCDATA_STATE");
      }
    }
    RCDATA_END_TAG_NAME_STATE(A) {
      if (Mw(A)) {
        this.currentToken.tagName += qx(A);
        this.tempBuff.push(A);
      } else if (nu(A)) {
        this.currentToken.tagName += jG(A);
        this.tempBuff.push(A);
      } else {
        if (this.lastStartTagName === this.currentToken.tagName) {
          if (b3(A)) {
            this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
            return;
          }
          if (A === K0.SOLIDUS) {
            this.state = "SELF_CLOSING_START_TAG_STATE";
            return;
          }
          if (A === K0.GREATER_THAN_SIGN) {
            this.state = "DATA_STATE";
            this._emitCurrentToken();
            return;
          }
        }
        this._emitChars("</");
        this._emitSeveralCodePoints(this.tempBuff);
        this._reconsumeInState("RCDATA_STATE");
      }
    }
    RAWTEXT_LESS_THAN_SIGN_STATE(A) {
      if (A === K0.SOLIDUS) {
        this.tempBuff = [];
        this.state = "RAWTEXT_END_TAG_OPEN_STATE";
      } else {
        this._emitChars("<");
        this._reconsumeInState("RAWTEXT_STATE");
      }
    }
    RAWTEXT_END_TAG_OPEN_STATE(A) {
      if (Nx(A)) {
        this._createEndTagToken();
        this._reconsumeInState("RAWTEXT_END_TAG_NAME_STATE");
      } else {
        this._emitChars("</");
        this._reconsumeInState("RAWTEXT_STATE");
      }
    }
    RAWTEXT_END_TAG_NAME_STATE(A) {
      if (Mw(A)) {
        this.currentToken.tagName += qx(A);
        this.tempBuff.push(A);
      } else if (nu(A)) {
        this.currentToken.tagName += jG(A);
        this.tempBuff.push(A);
      } else {
        if (this.lastStartTagName === this.currentToken.tagName) {
          if (b3(A)) {
            this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
            return;
          }
          if (A === K0.SOLIDUS) {
            this.state = "SELF_CLOSING_START_TAG_STATE";
            return;
          }
          if (A === K0.GREATER_THAN_SIGN) {
            this._emitCurrentToken();
            this.state = "DATA_STATE";
            return;
          }
        }
        this._emitChars("</");
        this._emitSeveralCodePoints(this.tempBuff);
        this._reconsumeInState("RAWTEXT_STATE");
      }
    }
    SCRIPT_DATA_LESS_THAN_SIGN_STATE(A) {
      if (A === K0.SOLIDUS) {
        this.tempBuff = [];
        this.state = "SCRIPT_DATA_END_TAG_OPEN_STATE";
      } else if (A === K0.EXCLAMATION_MARK) {
        this.state = "SCRIPT_DATA_ESCAPE_START_STATE";
        this._emitChars("<!");
      } else {
        this._emitChars("<");
        this._reconsumeInState("SCRIPT_DATA_STATE");
      }
    }
    SCRIPT_DATA_END_TAG_OPEN_STATE(A) {
      if (Nx(A)) {
        this._createEndTagToken();
        this._reconsumeInState("SCRIPT_DATA_END_TAG_NAME_STATE");
      } else {
        this._emitChars("</");
        this._reconsumeInState("SCRIPT_DATA_STATE");
      }
    }
    SCRIPT_DATA_END_TAG_NAME_STATE(A) {
      if (Mw(A)) {
        this.currentToken.tagName += qx(A);
        this.tempBuff.push(A);
      } else if (nu(A)) {
        this.currentToken.tagName += jG(A);
        this.tempBuff.push(A);
      } else {
        if (this.lastStartTagName === this.currentToken.tagName) {
          if (b3(A)) {
            this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
            return;
          } else if (A === K0.SOLIDUS) {
            this.state = "SELF_CLOSING_START_TAG_STATE";
            return;
          } else if (A === K0.GREATER_THAN_SIGN) {
            this._emitCurrentToken();
            this.state = "DATA_STATE";
            return;
          }
        }
        this._emitChars("</");
        this._emitSeveralCodePoints(this.tempBuff);
        this._reconsumeInState("SCRIPT_DATA_STATE");
      }
    }
    SCRIPT_DATA_ESCAPE_START_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "SCRIPT_DATA_ESCAPE_START_DASH_STATE";
        this._emitChars("-");
      } else {
        this._reconsumeInState("SCRIPT_DATA_STATE");
      }
    }
    SCRIPT_DATA_ESCAPE_START_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE";
        this._emitChars("-");
      } else {
        this._reconsumeInState("SCRIPT_DATA_STATE");
      }
    }
    SCRIPT_DATA_ESCAPED_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "SCRIPT_DATA_ESCAPED_DASH_STATE";
        this._emitChars("-");
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._err(NA.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_ESCAPED_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE";
        this._emitChars("-");
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.state = "SCRIPT_DATA_ESCAPED_STATE";
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._err(NA.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
      } else {
        this.state = "SCRIPT_DATA_ESCAPED_STATE";
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_ESCAPED_DASH_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this._emitChars("-");
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this.state = "SCRIPT_DATA_STATE";
        this._emitChars(">");
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.state = "SCRIPT_DATA_ESCAPED_STATE";
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._err(NA.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
      } else {
        this.state = "SCRIPT_DATA_ESCAPED_STATE";
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE(A) {
      if (A === K0.SOLIDUS) {
        this.tempBuff = [];
        this.state = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE";
      } else if (Nx(A)) {
        this.tempBuff = [];
        this._emitChars("<");
        this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE");
      } else {
        this._emitChars("<");
        this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE");
      }
    }
    SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE(A) {
      if (Nx(A)) {
        this._createEndTagToken();
        this._reconsumeInState("SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE");
      } else {
        this._emitChars("</");
        this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE");
      }
    }
    SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE(A) {
      if (Mw(A)) {
        this.currentToken.tagName += qx(A);
        this.tempBuff.push(A);
      } else if (nu(A)) {
        this.currentToken.tagName += jG(A);
        this.tempBuff.push(A);
      } else {
        if (this.lastStartTagName === this.currentToken.tagName) {
          if (b3(A)) {
            this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
            return;
          }
          if (A === K0.SOLIDUS) {
            this.state = "SELF_CLOSING_START_TAG_STATE";
            return;
          }
          if (A === K0.GREATER_THAN_SIGN) {
            this._emitCurrentToken();
            this.state = "DATA_STATE";
            return;
          }
        }
        this._emitChars("</");
        this._emitSeveralCodePoints(this.tempBuff);
        this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE");
      }
    }
    SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE(A) {
      if (b3(A) || A === K0.SOLIDUS || A === K0.GREATER_THAN_SIGN) {
        this.state = this._isTempBufferEqualToScriptString() ? "SCRIPT_DATA_DOUBLE_ESCAPED_STATE" : "SCRIPT_DATA_ESCAPED_STATE";
        this._emitCodePoint(A);
      } else if (Mw(A)) {
        this.tempBuff.push(sj1(A));
        this._emitCodePoint(A);
      } else if (nu(A)) {
        this.tempBuff.push(A);
        this._emitCodePoint(A);
      } else {
        this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE");
      }
    }
    SCRIPT_DATA_DOUBLE_ESCAPED_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE";
        this._emitChars("-");
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE";
        this._emitChars("<");
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._err(NA.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE";
        this._emitChars("-");
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE";
        this._emitChars("<");
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE";
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._err(NA.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
      } else {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE";
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this._emitChars("-");
      } else if (A === K0.LESS_THAN_SIGN) {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE";
        this._emitChars("<");
      } else if (A === K0.GREATER_THAN_SIGN) {
        this.state = "SCRIPT_DATA_STATE";
        this._emitChars(">");
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE";
        this._emitChars(z7.REPLACEMENT_CHARACTER);
      } else if (A === K0.EOF) {
        this._err(NA.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
      } else {
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE";
        this._emitCodePoint(A);
      }
    }
    SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE(A) {
      if (A === K0.SOLIDUS) {
        this.tempBuff = [];
        this.state = "SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE";
        this._emitChars("/");
      } else {
        this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPED_STATE");
      }
    }
    SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE(A) {
      if (b3(A) || A === K0.SOLIDUS || A === K0.GREATER_THAN_SIGN) {
        this.state = this._isTempBufferEqualToScriptString() ? "SCRIPT_DATA_ESCAPED_STATE" : "SCRIPT_DATA_DOUBLE_ESCAPED_STATE";
        this._emitCodePoint(A);
      } else if (Mw(A)) {
        this.tempBuff.push(sj1(A));
        this._emitCodePoint(A);
      } else if (nu(A)) {
        this.tempBuff.push(A);
        this._emitCodePoint(A);
      } else {
        this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPED_STATE");
      }
    }
    BEFORE_ATTRIBUTE_NAME_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.SOLIDUS || A === K0.GREATER_THAN_SIGN || A === K0.EOF) {
        this._reconsumeInState("AFTER_ATTRIBUTE_NAME_STATE");
      } else if (A === K0.EQUALS_SIGN) {
        this._err(NA.unexpectedEqualsSignBeforeAttributeName);
        this._createAttr("=");
        this.state = "ATTRIBUTE_NAME_STATE";
      } else {
        this._createAttr("");
        this._reconsumeInState("ATTRIBUTE_NAME_STATE");
      }
    }
    ATTRIBUTE_NAME_STATE(A) {
      if (b3(A) || A === K0.SOLIDUS || A === K0.GREATER_THAN_SIGN || A === K0.EOF) {
        this._leaveAttrName("AFTER_ATTRIBUTE_NAME_STATE");
        this._unconsume();
      } else if (A === K0.EQUALS_SIGN) {
        this._leaveAttrName("BEFORE_ATTRIBUTE_VALUE_STATE");
      } else if (Mw(A)) {
        this.currentAttr.name += qx(A);
      } else if (A === K0.QUOTATION_MARK || A === K0.APOSTROPHE || A === K0.LESS_THAN_SIGN) {
        this._err(NA.unexpectedCharacterInAttributeName);
        this.currentAttr.name += jG(A);
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentAttr.name += z7.REPLACEMENT_CHARACTER;
      } else {
        this.currentAttr.name += jG(A);
      }
    }
    AFTER_ATTRIBUTE_NAME_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.SOLIDUS) {
        this.state = "SELF_CLOSING_START_TAG_STATE";
      } else if (A === K0.EQUALS_SIGN) {
        this.state = "BEFORE_ATTRIBUTE_VALUE_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this._createAttr("");
        this._reconsumeInState("ATTRIBUTE_NAME_STATE");
      }
    }
    BEFORE_ATTRIBUTE_VALUE_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.QUOTATION_MARK) {
        this.state = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this.state = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingAttributeValue);
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else {
        this._reconsumeInState("ATTRIBUTE_VALUE_UNQUOTED_STATE");
      }
    }
    ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE(A) {
      if (A === K0.QUOTATION_MARK) {
        this.state = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE";
      } else if (A === K0.AMPERSAND) {
        this.returnState = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE";
        this.state = "CHARACTER_REFERENCE_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentAttr.value += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this.currentAttr.value += jG(A);
      }
    }
    ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE(A) {
      if (A === K0.APOSTROPHE) {
        this.state = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE";
      } else if (A === K0.AMPERSAND) {
        this.returnState = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE";
        this.state = "CHARACTER_REFERENCE_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentAttr.value += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this.currentAttr.value += jG(A);
      }
    }
    ATTRIBUTE_VALUE_UNQUOTED_STATE(A) {
      if (b3(A)) {
        this._leaveAttrValue("BEFORE_ATTRIBUTE_NAME_STATE");
      } else if (A === K0.AMPERSAND) {
        this.returnState = "ATTRIBUTE_VALUE_UNQUOTED_STATE";
        this.state = "CHARACTER_REFERENCE_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._leaveAttrValue("DATA_STATE");
        this._emitCurrentToken();
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentAttr.value += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.QUOTATION_MARK || A === K0.APOSTROPHE || A === K0.LESS_THAN_SIGN || A === K0.EQUALS_SIGN || A === K0.GRAVE_ACCENT) {
        this._err(NA.unexpectedCharacterInUnquotedAttributeValue);
        this.currentAttr.value += jG(A);
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this.currentAttr.value += jG(A);
      }
    }
    AFTER_ATTRIBUTE_VALUE_QUOTED_STATE(A) {
      if (b3(A)) {
        this._leaveAttrValue("BEFORE_ATTRIBUTE_NAME_STATE");
      } else if (A === K0.SOLIDUS) {
        this._leaveAttrValue("SELF_CLOSING_START_TAG_STATE");
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._leaveAttrValue("DATA_STATE");
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this._err(NA.missingWhitespaceBetweenAttributes);
        this._reconsumeInState("BEFORE_ATTRIBUTE_NAME_STATE");
      }
    }
    SELF_CLOSING_START_TAG_STATE(A) {
      if (A === K0.GREATER_THAN_SIGN) {
        this.currentToken.selfClosing = true;
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInTag);
        this._emitEOFToken();
      } else {
        this._err(NA.unexpectedSolidusInTag);
        this._reconsumeInState("BEFORE_ATTRIBUTE_NAME_STATE");
      }
    }
    BOGUS_COMMENT_STATE(A) {
      if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._emitCurrentToken();
        this._emitEOFToken();
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.data += z7.REPLACEMENT_CHARACTER;
      } else {
        this.currentToken.data += jG(A);
      }
    }
    MARKUP_DECLARATION_OPEN_STATE(A) {
      if (this._consumeSequenceIfMatch(iu.DASH_DASH_STRING, A, true)) {
        this._createCommentToken();
        this.state = "COMMENT_START_STATE";
      } else if (this._consumeSequenceIfMatch(iu.DOCTYPE_STRING, A, false)) {
        this.state = "DOCTYPE_STATE";
      } else if (this._consumeSequenceIfMatch(iu.CDATA_START_STRING, A, true)) {
        if (this.allowCDATA) {
          this.state = "CDATA_SECTION_STATE";
        } else {
          this._err(NA.cdataInHtmlContent);
          this._createCommentToken();
          this.currentToken.data = "[CDATA[";
          this.state = "BOGUS_COMMENT_STATE";
        }
      } else if (!this._ensureHibernation()) {
        this._err(NA.incorrectlyOpenedComment);
        this._createCommentToken();
        this._reconsumeInState("BOGUS_COMMENT_STATE");
      }
    }
    COMMENT_START_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "COMMENT_START_DASH_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.abruptClosingOfEmptyComment);
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else {
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    COMMENT_START_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "COMMENT_END_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.abruptClosingOfEmptyComment);
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInComment);
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.data += "-";
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    COMMENT_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "COMMENT_END_DASH_STATE";
      } else if (A === K0.LESS_THAN_SIGN) {
        this.currentToken.data += "<";
        this.state = "COMMENT_LESS_THAN_SIGN_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.data += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.EOF) {
        this._err(NA.eofInComment);
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.data += jG(A);
      }
    }
    COMMENT_LESS_THAN_SIGN_STATE(A) {
      if (A === K0.EXCLAMATION_MARK) {
        this.currentToken.data += "!";
        this.state = "COMMENT_LESS_THAN_SIGN_BANG_STATE";
      } else if (A === K0.LESS_THAN_SIGN) {
        this.currentToken.data += "!";
      } else {
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    COMMENT_LESS_THAN_SIGN_BANG_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "COMMENT_LESS_THAN_SIGN_BANG_DASH_STATE";
      } else {
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    COMMENT_LESS_THAN_SIGN_BANG_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH_STATE";
      } else {
        this._reconsumeInState("COMMENT_END_DASH_STATE");
      }
    }
    COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH_STATE(A) {
      if (A !== K0.GREATER_THAN_SIGN && A !== K0.EOF) {
        this._err(NA.nestedComment);
      }
      this._reconsumeInState("COMMENT_END_STATE");
    }
    COMMENT_END_DASH_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.state = "COMMENT_END_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInComment);
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.data += "-";
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    COMMENT_END_STATE(A) {
      if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EXCLAMATION_MARK) {
        this.state = "COMMENT_END_BANG_STATE";
      } else if (A === K0.HYPHEN_MINUS) {
        this.currentToken.data += "-";
      } else if (A === K0.EOF) {
        this._err(NA.eofInComment);
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.data += "--";
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    COMMENT_END_BANG_STATE(A) {
      if (A === K0.HYPHEN_MINUS) {
        this.currentToken.data += "--!";
        this.state = "COMMENT_END_DASH_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.incorrectlyClosedComment);
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInComment);
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.data += "--!";
        this._reconsumeInState("COMMENT_STATE");
      }
    }
    DOCTYPE_STATE(A) {
      if (b3(A)) {
        this.state = "BEFORE_DOCTYPE_NAME_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._reconsumeInState("BEFORE_DOCTYPE_NAME_STATE");
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this._createDoctypeToken(null);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingWhitespaceBeforeDoctypeName);
        this._reconsumeInState("BEFORE_DOCTYPE_NAME_STATE");
      }
    }
    BEFORE_DOCTYPE_NAME_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (Mw(A)) {
        this._createDoctypeToken(qx(A));
        this.state = "DOCTYPE_NAME_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this._createDoctypeToken(z7.REPLACEMENT_CHARACTER);
        this.state = "DOCTYPE_NAME_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingDoctypeName);
        this._createDoctypeToken(null);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this._createDoctypeToken(null);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._createDoctypeToken(jG(A));
        this.state = "DOCTYPE_NAME_STATE";
      }
    }
    DOCTYPE_NAME_STATE(A) {
      if (b3(A)) {
        this.state = "AFTER_DOCTYPE_NAME_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (Mw(A)) {
        this.currentToken.name += qx(A);
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.name += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.name += jG(A);
      }
    }
    AFTER_DOCTYPE_NAME_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else if (this._consumeSequenceIfMatch(iu.PUBLIC_STRING, A, false)) {
        this.state = "AFTER_DOCTYPE_PUBLIC_KEYWORD_STATE";
      } else if (this._consumeSequenceIfMatch(iu.SYSTEM_STRING, A, false)) {
        this.state = "AFTER_DOCTYPE_SYSTEM_KEYWORD_STATE";
      } else if (!this._ensureHibernation()) {
        this._err(NA.invalidCharacterSequenceAfterDoctypeName);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    AFTER_DOCTYPE_PUBLIC_KEYWORD_STATE(A) {
      if (b3(A)) {
        this.state = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
      } else if (A === K0.QUOTATION_MARK) {
        this._err(NA.missingWhitespaceAfterDoctypePublicKeyword);
        this.currentToken.publicId = "";
        this.state = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this._err(NA.missingWhitespaceAfterDoctypePublicKeyword);
        this.currentToken.publicId = "";
        this.state = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingDoctypePublicIdentifier);
        this.currentToken.forceQuirks = true;
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingQuoteBeforeDoctypePublicIdentifier);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.QUOTATION_MARK) {
        this.currentToken.publicId = "";
        this.state = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this.currentToken.publicId = "";
        this.state = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingDoctypePublicIdentifier);
        this.currentToken.forceQuirks = true;
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingQuoteBeforeDoctypePublicIdentifier);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE(A) {
      if (A === K0.QUOTATION_MARK) {
        this.state = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.publicId += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.abruptDoctypePublicIdentifier);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.publicId += jG(A);
      }
    }
    DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE(A) {
      if (A === K0.APOSTROPHE) {
        this.state = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.publicId += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.abruptDoctypePublicIdentifier);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.publicId += jG(A);
      }
    }
    AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE(A) {
      if (b3(A)) {
        this.state = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.QUOTATION_MARK) {
        this._err(NA.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers);
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this._err(NA.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers);
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingQuoteBeforeDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.GREATER_THAN_SIGN) {
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.QUOTATION_MARK) {
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingQuoteBeforeDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    AFTER_DOCTYPE_SYSTEM_KEYWORD_STATE(A) {
      if (b3(A)) {
        this.state = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
      } else if (A === K0.QUOTATION_MARK) {
        this._err(NA.missingWhitespaceAfterDoctypeSystemKeyword);
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this._err(NA.missingWhitespaceAfterDoctypeSystemKeyword);
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingQuoteBeforeDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.QUOTATION_MARK) {
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
      } else if (A === K0.APOSTROPHE) {
        this.currentToken.systemId = "";
        this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.missingDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this.state = "DATA_STATE";
        this._emitCurrentToken();
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.missingQuoteBeforeDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE(A) {
      if (A === K0.QUOTATION_MARK) {
        this.state = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.systemId += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.abruptDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.systemId += jG(A);
      }
    }
    DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE(A) {
      if (A === K0.APOSTROPHE) {
        this.state = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
        this.currentToken.systemId += z7.REPLACEMENT_CHARACTER;
      } else if (A === K0.GREATER_THAN_SIGN) {
        this._err(NA.abruptDoctypeSystemIdentifier);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this.currentToken.systemId += jG(A);
      }
    }
    AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE(A) {
      if (b3(A)) {
        return;
      }
      if (A === K0.GREATER_THAN_SIGN) {
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInDoctype);
        this.currentToken.forceQuirks = true;
        this._emitCurrentToken();
        this._emitEOFToken();
      } else {
        this._err(NA.unexpectedCharacterAfterDoctypeSystemIdentifier);
        this._reconsumeInState("BOGUS_DOCTYPE_STATE");
      }
    }
    BOGUS_DOCTYPE_STATE(A) {
      if (A === K0.GREATER_THAN_SIGN) {
        this._emitCurrentToken();
        this.state = "DATA_STATE";
      } else if (A === K0.NULL) {
        this._err(NA.unexpectedNullCharacter);
      } else if (A === K0.EOF) {
        this._emitCurrentToken();
        this._emitEOFToken();
      }
    }
    CDATA_SECTION_STATE(A) {
      if (A === K0.RIGHT_SQUARE_BRACKET) {
        this.state = "CDATA_SECTION_BRACKET_STATE";
      } else if (A === K0.EOF) {
        this._err(NA.eofInCdata);
        this._emitEOFToken();
      } else {
        this._emitCodePoint(A);
      }
    }
    CDATA_SECTION_BRACKET_STATE(A) {
      if (A === K0.RIGHT_SQUARE_BRACKET) {
        this.state = "CDATA_SECTION_END_STATE";
      } else {
        this._emitChars("]");
        this._reconsumeInState("CDATA_SECTION_STATE");
      }
    }
    CDATA_SECTION_END_STATE(A) {
      if (A === K0.GREATER_THAN_SIGN) {
        this.state = "DATA_STATE";
      } else if (A === K0.RIGHT_SQUARE_BRACKET) {
        this._emitChars("]");
      } else {
        this._emitChars("]]");
        this._reconsumeInState("CDATA_SECTION_STATE");
      }
    }
    CHARACTER_REFERENCE_STATE(A) {
      this.tempBuff = [K0.AMPERSAND];
      if (A === K0.NUMBER_SIGN) {
        this.tempBuff.push(A);
        this.state = "NUMERIC_CHARACTER_REFERENCE_STATE";
      } else if (wH0(A)) {
        this._reconsumeInState("NAMED_CHARACTER_REFERENCE_STATE");
      } else {
        this._flushCodePointsConsumedAsCharacterReference();
        this._reconsumeInState(this.returnState);
      }
    }
    NAMED_CHARACTER_REFERENCE_STATE(A) {
      let B = this._matchNamedCharacterReference(A);
      if (this._ensureHibernation()) {
        this.tempBuff = [K0.AMPERSAND];
      } else if (B) {
        let Q = this.tempBuff[this.tempBuff.length - 1] === K0.SEMICOLON;
        if (!this._isCharacterReferenceAttributeQuirk(Q)) {
          if (!Q) {
            this._errOnNextCodePoint(NA.missingSemicolonAfterCharacterReference);
          }
          this.tempBuff = B;
        }
        this._flushCodePointsConsumedAsCharacterReference();
        this.state = this.returnState;
      } else {
        this._flushCodePointsConsumedAsCharacterReference();
        this.state = "AMBIGUOS_AMPERSAND_STATE";
      }
    }
    AMBIGUOS_AMPERSAND_STATE(A) {
      if (wH0(A)) {
        if (this._isCharacterReferenceInAttribute()) {
          this.currentAttr.value += jG(A);
        } else {
          this._emitCodePoint(A);
        }
      } else {
        if (A === K0.SEMICOLON) {
          this._err(NA.unknownNamedCharacterReference);
        }
        this._reconsumeInState(this.returnState);
      }
    }
    NUMERIC_CHARACTER_REFERENCE_STATE(A) {
      this.charRefCode = 0;
      if (A === K0.LATIN_SMALL_X || A === K0.LATIN_CAPITAL_X) {
        this.tempBuff.push(A);
        this.state = "HEXADEMICAL_CHARACTER_REFERENCE_START_STATE";
      } else {
        this._reconsumeInState("DECIMAL_CHARACTER_REFERENCE_START_STATE");
      }
    }
    HEXADEMICAL_CHARACTER_REFERENCE_START_STATE(A) {
      if (WM6(A)) {
        this._reconsumeInState("HEXADEMICAL_CHARACTER_REFERENCE_STATE");
      } else {
        this._err(NA.absenceOfDigitsInNumericCharacterReference);
        this._flushCodePointsConsumedAsCharacterReference();
        this._reconsumeInState(this.returnState);
      }
    }
    DECIMAL_CHARACTER_REFERENCE_START_STATE(A) {
      if (QZ1(A)) {
        this._reconsumeInState("DECIMAL_CHARACTER_REFERENCE_STATE");
      } else {
        this._err(NA.absenceOfDigitsInNumericCharacterReference);
        this._flushCodePointsConsumedAsCharacterReference();
        this._reconsumeInState(this.returnState);
      }
    }
    HEXADEMICAL_CHARACTER_REFERENCE_STATE(A) {
      if (Qt2(A)) {
        this.charRefCode = this.charRefCode * 16 + A - 55;
      } else if (Zt2(A)) {
        this.charRefCode = this.charRefCode * 16 + A - 87;
      } else if (QZ1(A)) {
        this.charRefCode = this.charRefCode * 16 + A - 48;
      } else if (A === K0.SEMICOLON) {
        this.state = "NUMERIC_CHARACTER_REFERENCE_END_STATE";
      } else {
        this._err(NA.missingSemicolonAfterCharacterReference);
        this._reconsumeInState("NUMERIC_CHARACTER_REFERENCE_END_STATE");
      }
    }
    DECIMAL_CHARACTER_REFERENCE_STATE(A) {
      if (QZ1(A)) {
        this.charRefCode = this.charRefCode * 10 + A - 48;
      } else if (A === K0.SEMICOLON) {
        this.state = "NUMERIC_CHARACTER_REFERENCE_END_STATE";
      } else {
        this._err(NA.missingSemicolonAfterCharacterReference);
        this._reconsumeInState("NUMERIC_CHARACTER_REFERENCE_END_STATE");
      }
    }
    NUMERIC_CHARACTER_REFERENCE_END_STATE() {
      if (this.charRefCode === K0.NULL) {
        this._err(NA.nullCharacterReference);
        this.charRefCode = K0.REPLACEMENT_CHARACTER;
      } else if (this.charRefCode > 1114111) {
        this._err(NA.characterReferenceOutsideUnicodeRange);
        this.charRefCode = K0.REPLACEMENT_CHARACTER;
      } else if (z7.isSurrogate(this.charRefCode)) {
        this._err(NA.surrogateCharacterReference);
        this.charRefCode = K0.REPLACEMENT_CHARACTER;
      } else if (z7.isUndefinedCodePoint(this.charRefCode)) {
        this._err(NA.noncharacterCharacterReference);
      } else if (z7.isControlCodePoint(this.charRefCode) || this.charRefCode === K0.CARRIAGE_RETURN) {
        this._err(NA.controlCharacterReference);
        let A = IM6[this.charRefCode];
        if (A) {
          this.charRefCode = A;
        }
      }
      this.tempBuff = [this.charRefCode];
      this._flushCodePointsConsumedAsCharacterReference();
      this._reconsumeInState(this.returnState);
    }
  }
  Y3.CHARACTER_TOKEN = "CHARACTER_TOKEN";
  Y3.NULL_CHARACTER_TOKEN = "NULL_CHARACTER_TOKEN";
  Y3.WHITESPACE_CHARACTER_TOKEN = "WHITESPACE_CHARACTER_TOKEN";
  Y3.START_TAG_TOKEN = "START_TAG_TOKEN";
  Y3.END_TAG_TOKEN = "END_TAG_TOKEN";
  Y3.COMMENT_TOKEN = "COMMENT_TOKEN";
  Y3.DOCTYPE_TOKEN = "DOCTYPE_TOKEN";
  Y3.EOF_TOKEN = "EOF_TOKEN";
  Y3.HIBERNATION_TOKEN = "HIBERNATION_TOKEN";
  Y3.MODE = {
    DATA: "DATA_STATE",
    RCDATA: "RCDATA_STATE",
    RAWTEXT: "RAWTEXT_STATE",
    SCRIPT_DATA: "SCRIPT_DATA_STATE",
    PLAINTEXT: "PLAINTEXT_STATE"
  };
  Y3.getTokenAttr = function (A, B) {
    for (let Q = A.attrs.length - 1; Q >= 0; Q--) {
      if (A.attrs[Q].name === B) {
        return A.attrs[Q].value;
      }
    }
    return null;
  };
  Gt2.exports = Y3;
}