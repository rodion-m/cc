(pe8, Je2) => {
  var C0 = ZZ1();
  var PO6 = Xt2();
  var it2 = Vt2();
  var SO6 = Mt2();
  var jO6 = bt2();
  var nt2 = DM();
  var yO6 = PH0();
  var kO6 = SH0();
  var at2 = jH0();
  var CM = pt2();
  var GX = aj1();
  var _O6 = nj1();
  var ru = Lx();
  var e = ru.TAG_NAMES;
  var hB = ru.NAMESPACES;
  var Ze2 = ru.ATTRS;
  var xO6 = {
    scriptingEnabled: true,
    sourceCodeLocationInfo: false,
    onParseError: null,
    treeAdapter: yO6
  };
  var vO6 = {
    [e.TR]: "IN_ROW_MODE",
    [e.TBODY]: "IN_TABLE_BODY_MODE",
    [e.THEAD]: "IN_TABLE_BODY_MODE",
    [e.TFOOT]: "IN_TABLE_BODY_MODE",
    [e.CAPTION]: "IN_CAPTION_MODE",
    [e.COLGROUP]: "IN_COLUMN_GROUP_MODE",
    [e.TABLE]: "IN_TABLE_MODE",
    [e.BODY]: "IN_BODY_MODE",
    [e.FRAMESET]: "IN_FRAMESET_MODE"
  };
  var bO6 = {
    [e.CAPTION]: "IN_TABLE_MODE",
    [e.COLGROUP]: "IN_TABLE_MODE",
    [e.TBODY]: "IN_TABLE_MODE",
    [e.TFOOT]: "IN_TABLE_MODE",
    [e.THEAD]: "IN_TABLE_MODE",
    [e.COL]: "IN_COLUMN_GROUP_MODE",
    [e.TR]: "IN_TABLE_BODY_MODE",
    [e.TD]: "IN_ROW_MODE",
    [e.TH]: "IN_ROW_MODE"
  };
  var _H0 = {
    INITIAL_MODE: {
      [C0.CHARACTER_TOKEN]: YZ1,
      [C0.NULL_CHARACTER_TOKEN]: YZ1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: u6,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: lO6,
      [C0.START_TAG_TOKEN]: YZ1,
      [C0.END_TAG_TOKEN]: YZ1,
      [C0.EOF_TOKEN]: YZ1
    },
    BEFORE_HTML_MODE: {
      [C0.CHARACTER_TOKEN]: WZ1,
      [C0.NULL_CHARACTER_TOKEN]: WZ1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: u6,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: pO6,
      [C0.END_TAG_TOKEN]: iO6,
      [C0.EOF_TOKEN]: WZ1
    },
    BEFORE_HEAD_MODE: {
      [C0.CHARACTER_TOKEN]: JZ1,
      [C0.NULL_CHARACTER_TOKEN]: JZ1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: u6,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: ej1,
      [C0.START_TAG_TOKEN]: nO6,
      [C0.END_TAG_TOKEN]: aO6,
      [C0.EOF_TOKEN]: JZ1
    },
    IN_HEAD_MODE: {
      [C0.CHARACTER_TOKEN]: XZ1,
      [C0.NULL_CHARACTER_TOKEN]: XZ1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: ej1,
      [C0.START_TAG_TOKEN]: dW,
      [C0.END_TAG_TOKEN]: ou,
      [C0.EOF_TOKEN]: XZ1
    },
    IN_HEAD_NO_SCRIPT_MODE: {
      [C0.CHARACTER_TOKEN]: FZ1,
      [C0.NULL_CHARACTER_TOKEN]: FZ1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: ej1,
      [C0.START_TAG_TOKEN]: sO6,
      [C0.END_TAG_TOKEN]: rO6,
      [C0.EOF_TOKEN]: FZ1
    },
    AFTER_HEAD_MODE: {
      [C0.CHARACTER_TOKEN]: VZ1,
      [C0.NULL_CHARACTER_TOKEN]: VZ1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: ej1,
      [C0.START_TAG_TOKEN]: oO6,
      [C0.END_TAG_TOKEN]: tO6,
      [C0.EOF_TOKEN]: VZ1
    },
    IN_BODY_MODE: {
      [C0.CHARACTER_TOKEN]: Ay1,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: QH,
      [C0.END_TAG_TOKEN]: xH0,
      [C0.EOF_TOKEN]: _P
    },
    TEXT_MODE: {
      [C0.CHARACTER_TOKEN]: BH,
      [C0.NULL_CHARACTER_TOKEN]: BH,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: u6,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: u6,
      [C0.END_TAG_TOKEN]: SR6,
      [C0.EOF_TOKEN]: jR6
    },
    IN_TABLE_MODE: {
      [C0.CHARACTER_TOKEN]: xP,
      [C0.NULL_CHARACTER_TOKEN]: xP,
      [C0.WHITESPACE_CHARACTER_TOKEN]: xP,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: vH0,
      [C0.END_TAG_TOKEN]: bH0,
      [C0.EOF_TOKEN]: _P
    },
    IN_TABLE_TEXT_MODE: {
      [C0.CHARACTER_TOKEN]: uR6,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: gR6,
      [C0.COMMENT_TOKEN]: IZ1,
      [C0.DOCTYPE_TOKEN]: IZ1,
      [C0.START_TAG_TOKEN]: IZ1,
      [C0.END_TAG_TOKEN]: IZ1,
      [C0.EOF_TOKEN]: IZ1
    },
    IN_CAPTION_MODE: {
      [C0.CHARACTER_TOKEN]: Ay1,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: mR6,
      [C0.END_TAG_TOKEN]: dR6,
      [C0.EOF_TOKEN]: _P
    },
    IN_COLUMN_GROUP_MODE: {
      [C0.CHARACTER_TOKEN]: Qy1,
      [C0.NULL_CHARACTER_TOKEN]: Qy1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: cR6,
      [C0.END_TAG_TOKEN]: lR6,
      [C0.EOF_TOKEN]: _P
    },
    IN_TABLE_BODY_MODE: {
      [C0.CHARACTER_TOKEN]: xP,
      [C0.NULL_CHARACTER_TOKEN]: xP,
      [C0.WHITESPACE_CHARACTER_TOKEN]: xP,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: pR6,
      [C0.END_TAG_TOKEN]: iR6,
      [C0.EOF_TOKEN]: _P
    },
    IN_ROW_MODE: {
      [C0.CHARACTER_TOKEN]: xP,
      [C0.NULL_CHARACTER_TOKEN]: xP,
      [C0.WHITESPACE_CHARACTER_TOKEN]: xP,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: nR6,
      [C0.END_TAG_TOKEN]: aR6,
      [C0.EOF_TOKEN]: _P
    },
    IN_CELL_MODE: {
      [C0.CHARACTER_TOKEN]: Ay1,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: sR6,
      [C0.END_TAG_TOKEN]: rR6,
      [C0.EOF_TOKEN]: _P
    },
    IN_SELECT_MODE: {
      [C0.CHARACTER_TOKEN]: BH,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: Ye2,
      [C0.END_TAG_TOKEN]: Ie2,
      [C0.EOF_TOKEN]: _P
    },
    IN_SELECT_IN_TABLE_MODE: {
      [C0.CHARACTER_TOKEN]: BH,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: oR6,
      [C0.END_TAG_TOKEN]: tR6,
      [C0.EOF_TOKEN]: _P
    },
    IN_TEMPLATE_MODE: {
      [C0.CHARACTER_TOKEN]: Ay1,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: eR6,
      [C0.END_TAG_TOKEN]: AT6,
      [C0.EOF_TOKEN]: We2
    },
    AFTER_BODY_MODE: {
      [C0.CHARACTER_TOKEN]: Zy1,
      [C0.NULL_CHARACTER_TOKEN]: Zy1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: cO6,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: BT6,
      [C0.END_TAG_TOKEN]: QT6,
      [C0.EOF_TOKEN]: GZ1
    },
    IN_FRAMESET_MODE: {
      [C0.CHARACTER_TOKEN]: u6,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: ZT6,
      [C0.END_TAG_TOKEN]: GT6,
      [C0.EOF_TOKEN]: GZ1
    },
    AFTER_FRAMESET_MODE: {
      [C0.CHARACTER_TOKEN]: u6,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: BH,
      [C0.COMMENT_TOKEN]: pI,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: YT6,
      [C0.END_TAG_TOKEN]: IT6,
      [C0.EOF_TOKEN]: GZ1
    },
    AFTER_AFTER_BODY_MODE: {
      [C0.CHARACTER_TOKEN]: By1,
      [C0.NULL_CHARACTER_TOKEN]: By1,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: st2,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: WT6,
      [C0.END_TAG_TOKEN]: By1,
      [C0.EOF_TOKEN]: GZ1
    },
    AFTER_AFTER_FRAMESET_MODE: {
      [C0.CHARACTER_TOKEN]: u6,
      [C0.NULL_CHARACTER_TOKEN]: u6,
      [C0.WHITESPACE_CHARACTER_TOKEN]: su,
      [C0.COMMENT_TOKEN]: st2,
      [C0.DOCTYPE_TOKEN]: u6,
      [C0.START_TAG_TOKEN]: JT6,
      [C0.END_TAG_TOKEN]: u6,
      [C0.EOF_TOKEN]: GZ1
    }
  };
  class Ge2 {
    constructor(A) {
      this.options = kO6(xO6, A);
      this.treeAdapter = this.options.treeAdapter;
      this.pendingScript = null;
      if (this.options.sourceCodeLocationInfo) {
        nt2.install(this, SO6);
      }
      if (this.options.onParseError) {
        nt2.install(this, jO6, {
          onParseError: this.options.onParseError
        });
      }
    }
    parse(A) {
      let B = this.treeAdapter.createDocument();
      this._bootstrap(B, null);
      this.tokenizer.write(A, true);
      this._runParsingLoop(null);
      return B;
    }
    parseFragment(A, B) {
      if (!B) {
        B = this.treeAdapter.createElement(e.TEMPLATE, hB.HTML, []);
      }
      let Q = this.treeAdapter.createElement("documentmock", hB.HTML, []);
      this._bootstrap(Q, B);
      if (this.treeAdapter.getTagName(B) === e.TEMPLATE) {
        this._pushTmplInsertionMode("IN_TEMPLATE_MODE");
      }
      this._initTokenizerForFragmentParsing();
      this._insertFakeRootElement();
      this._resetInsertionMode();
      this._findFormInFragmentContext();
      this.tokenizer.write(A, true);
      this._runParsingLoop(null);
      let Z = this.treeAdapter.getFirstChild(Q);
      let G = this.treeAdapter.createDocumentFragment();
      this._adoptNodes(Z, G);
      return G;
    }
    _bootstrap(A, B) {
      this.tokenizer = new C0(this.options);
      this.stopped = false;
      this.insertionMode = "INITIAL_MODE";
      this.originalInsertionMode = "";
      this.document = A;
      this.fragmentContext = B;
      this.headElement = null;
      this.formElement = null;
      this.openElements = new PO6(this.document, this.treeAdapter);
      this.activeFormattingElements = new it2(this.treeAdapter);
      this.tmplInsertionModeStack = [];
      this.tmplInsertionModeStackTop = -1;
      this.currentTmplInsertionMode = null;
      this.pendingCharacterTokens = [];
      this.hasNonWhitespacePendingCharacterToken = false;
      this.framesetOk = true;
      this.skipNextNewLine = false;
      this.fosterParentingEnabled = false;
    }
    _err() {}
    _runParsingLoop(A) {
      while (!this.stopped) {
        this._setupTokenizerCDATAMode();
        let B = this.tokenizer.getNextToken();
        if (B.type === C0.HIBERNATION_TOKEN) {
          break;
        }
        if (this.skipNextNewLine) {
          this.skipNextNewLine = false;
          if (B.type === C0.WHITESPACE_CHARACTER_TOKEN && B.chars[0] === `
`) {
            if (B.chars.length === 1) {
              continue;
            }
            B.chars = B.chars.substr(1);
          }
        }
        this._processInputToken(B);
        if (A && this.pendingScript) {
          break;
        }
      }
    }
    runParsingLoopForCurrentChunk(A, B) {
      this._runParsingLoop(B);
      if (B && this.pendingScript) {
        let Q = this.pendingScript;
        this.pendingScript = null;
        B(Q);
        return;
      }
      if (A) {
        A();
      }
    }
    _setupTokenizerCDATAMode() {
      let A = this._getAdjustedCurrentElement();
      this.tokenizer.allowCDATA = A && A !== this.document && this.treeAdapter.getNamespaceURI(A) !== hB.HTML && !this._isIntegrationPoint(A);
    }
    _switchToTextParsing(A, B) {
      this._insertElement(A, hB.HTML);
      this.tokenizer.state = B;
      this.originalInsertionMode = this.insertionMode;
      this.insertionMode = "TEXT_MODE";
    }
    switchToPlaintextParsing() {
      this.insertionMode = "TEXT_MODE";
      this.originalInsertionMode = "IN_BODY_MODE";
      this.tokenizer.state = C0.MODE.PLAINTEXT;
    }
    _getAdjustedCurrentElement() {
      if (this.openElements.stackTop === 0 && this.fragmentContext) {
        return this.fragmentContext;
      } else {
        return this.openElements.current;
      }
    }
    _findFormInFragmentContext() {
      let A = this.fragmentContext;
      do {
        if (this.treeAdapter.getTagName(A) === e.FORM) {
          this.formElement = A;
          break;
        }
        A = this.treeAdapter.getParentNode(A);
      } while (A);
    }
    _initTokenizerForFragmentParsing() {
      if (this.treeAdapter.getNamespaceURI(this.fragmentContext) === hB.HTML) {
        let A = this.treeAdapter.getTagName(this.fragmentContext);
        if (A === e.TITLE || A === e.TEXTAREA) {
          this.tokenizer.state = C0.MODE.RCDATA;
        } else if (A === e.STYLE || A === e.XMP || A === e.IFRAME || A === e.NOEMBED || A === e.NOFRAMES || A === e.NOSCRIPT) {
          this.tokenizer.state = C0.MODE.RAWTEXT;
        } else if (A === e.SCRIPT) {
          this.tokenizer.state = C0.MODE.SCRIPT_DATA;
        } else if (A === e.PLAINTEXT) {
          this.tokenizer.state = C0.MODE.PLAINTEXT;
        }
      }
    }
    _setDocumentType(A) {
      let B = A.name || "";
      let Q = A.publicId || "";
      let Z = A.systemId || "";
      this.treeAdapter.setDocumentType(this.document, B, Q, Z);
    }
    _attachElementToTree(A) {
      if (this._shouldFosterParentOnInsertion()) {
        this._fosterParentElement(A);
      } else {
        let B = this.openElements.currentTmplContent || this.openElements.current;
        this.treeAdapter.appendChild(B, A);
      }
    }
    _appendElement(A, B) {
      let Q = this.treeAdapter.createElement(A.tagName, B, A.attrs);
      this._attachElementToTree(Q);
    }
    _insertElement(A, B) {
      let Q = this.treeAdapter.createElement(A.tagName, B, A.attrs);
      this._attachElementToTree(Q);
      this.openElements.push(Q);
    }
    _insertFakeElement(A) {
      let B = this.treeAdapter.createElement(A, hB.HTML, []);
      this._attachElementToTree(B);
      this.openElements.push(B);
    }
    _insertTemplate(A) {
      let B = this.treeAdapter.createElement(A.tagName, hB.HTML, A.attrs);
      let Q = this.treeAdapter.createDocumentFragment();
      this.treeAdapter.setTemplateContent(B, Q);
      this._attachElementToTree(B);
      this.openElements.push(B);
    }
    _insertFakeRootElement() {
      let A = this.treeAdapter.createElement(e.HTML, hB.HTML, []);
      this.treeAdapter.appendChild(this.openElements.current, A);
      this.openElements.push(A);
    }
    _appendCommentNode(A, B) {
      let Q = this.treeAdapter.createCommentNode(A.data);
      this.treeAdapter.appendChild(B, Q);
    }
    _insertCharacters(A) {
      if (this._shouldFosterParentOnInsertion()) {
        this._fosterParentText(A.chars);
      } else {
        let B = this.openElements.currentTmplContent || this.openElements.current;
        this.treeAdapter.insertText(B, A.chars);
      }
    }
    _adoptNodes(A, B) {
      for (let Q = this.treeAdapter.getFirstChild(A); Q; Q = this.treeAdapter.getFirstChild(A)) {
        this.treeAdapter.detachNode(Q);
        this.treeAdapter.appendChild(B, Q);
      }
    }
    _shouldProcessTokenInForeignContent(A) {
      let B = this._getAdjustedCurrentElement();
      if (!B || B === this.document) {
        return false;
      }
      let Q = this.treeAdapter.getNamespaceURI(B);
      if (Q === hB.HTML) {
        return false;
      }
      if (this.treeAdapter.getTagName(B) === e.ANNOTATION_XML && Q === hB.MATHML && A.type === C0.START_TAG_TOKEN && A.tagName === e.SVG) {
        return false;
      }
      let Z = A.type === C0.CHARACTER_TOKEN || A.type === C0.NULL_CHARACTER_TOKEN || A.type === C0.WHITESPACE_CHARACTER_TOKEN;
      if ((A.type === C0.START_TAG_TOKEN && A.tagName !== e.MGLYPH && A.tagName !== e.MALIGNMARK || Z) && this._isIntegrationPoint(B, hB.MATHML)) {
        return false;
      }
      if ((A.type === C0.START_TAG_TOKEN || Z) && this._isIntegrationPoint(B, hB.HTML)) {
        return false;
      }
      return A.type !== C0.EOF_TOKEN;
    }
    _processToken(A) {
      _H0[this.insertionMode][A.type](this, A);
    }
    _processTokenInBodyMode(A) {
      _H0.IN_BODY_MODE[A.type](this, A);
    }
    _processTokenInForeignContent(A) {
      if (A.type === C0.CHARACTER_TOKEN) {
        FT6(this, A);
      } else if (A.type === C0.NULL_CHARACTER_TOKEN) {
        XT6(this, A);
      } else if (A.type === C0.WHITESPACE_CHARACTER_TOKEN) {
        BH(this, A);
      } else if (A.type === C0.COMMENT_TOKEN) {
        pI(this, A);
      } else if (A.type === C0.START_TAG_TOKEN) {
        VT6(this, A);
      } else if (A.type === C0.END_TAG_TOKEN) {
        KT6(this, A);
      }
    }
    _processInputToken(A) {
      if (this._shouldProcessTokenInForeignContent(A)) {
        this._processTokenInForeignContent(A);
      } else {
        this._processToken(A);
      }
      if (A.type === C0.START_TAG_TOKEN && A.selfClosing && !A.ackSelfClosing) {
        this._err(GX.nonVoidHtmlElementStartTagWithTrailingSolidus);
      }
    }
    _isIntegrationPoint(A, B) {
      let Q = this.treeAdapter.getTagName(A);
      let Z = this.treeAdapter.getNamespaceURI(A);
      let G = this.treeAdapter.getAttrList(A);
      return CM.isIntegrationPoint(Q, Z, G, B);
    }
    _reconstructActiveFormattingElements() {
      let A = this.activeFormattingElements.length;
      if (A) {
        let B = A;
        let Q = null;
        do {
          B--;
          Q = this.activeFormattingElements.entries[B];
          if (Q.type === it2.MARKER_ENTRY || this.openElements.contains(Q.element)) {
            B++;
            break;
          }
        } while (B > 0);
        for (let Z = B; Z < A; Z++) {
          Q = this.activeFormattingElements.entries[Z];
          this._insertElement(Q.token, this.treeAdapter.getNamespaceURI(Q.element));
          Q.element = this.openElements.current;
        }
      }
    }
    _closeTableCell() {
      this.openElements.generateImpliedEndTags();
      this.openElements.popUntilTableCellPopped();
      this.activeFormattingElements.clearToLastMarker();
      this.insertionMode = "IN_ROW_MODE";
    }
    _closePElement() {
      this.openElements.generateImpliedEndTagsWithExclusion(e.P);
      this.openElements.popUntilTagNamePopped(e.P);
    }
    _resetInsertionMode() {
      for (let A = this.openElements.stackTop, B = false; A >= 0; A--) {
        let Q = this.openElements.items[A];
        if (A === 0) {
          B = true;
          if (this.fragmentContext) {
            Q = this.fragmentContext;
          }
        }
        let Z = this.treeAdapter.getTagName(Q);
        let G = vO6[Z];
        if (G) {
          this.insertionMode = G;
          break;
        } else if (!B && (Z === e.TD || Z === e.TH)) {
          this.insertionMode = "IN_CELL_MODE";
          break;
        } else if (!B && Z === e.HEAD) {
          this.insertionMode = "IN_HEAD_MODE";
          break;
        } else if (Z === e.SELECT) {
          this._resetInsertionModeForSelect(A);
          break;
        } else if (Z === e.TEMPLATE) {
          this.insertionMode = this.currentTmplInsertionMode;
          break;
        } else if (Z === e.HTML) {
          this.insertionMode = this.headElement ? "AFTER_HEAD_MODE" : "BEFORE_HEAD_MODE";
          break;
        } else if (B) {
          this.insertionMode = "IN_BODY_MODE";
          break;
        }
      }
    }
    _resetInsertionModeForSelect(A) {
      if (A > 0) {
        for (let B = A - 1; B > 0; B--) {
          let Q = this.openElements.items[B];
          let Z = this.treeAdapter.getTagName(Q);
          if (Z === e.TEMPLATE) {
            break;
          } else if (Z === e.TABLE) {
            this.insertionMode = "IN_SELECT_IN_TABLE_MODE";
            return;
          }
        }
      }
      this.insertionMode = "IN_SELECT_MODE";
    }
    _pushTmplInsertionMode(A) {
      this.tmplInsertionModeStack.push(A);
      this.tmplInsertionModeStackTop++;
      this.currentTmplInsertionMode = A;
    }
    _popTmplInsertionMode() {
      this.tmplInsertionModeStack.pop();
      this.tmplInsertionModeStackTop--;
      this.currentTmplInsertionMode = this.tmplInsertionModeStack[this.tmplInsertionModeStackTop];
    }
    _isElementCausesFosterParenting(A) {
      let B = this.treeAdapter.getTagName(A);
      return B === e.TABLE || B === e.TBODY || B === e.TFOOT || B === e.THEAD || B === e.TR;
    }
    _shouldFosterParentOnInsertion() {
      return this.fosterParentingEnabled && this._isElementCausesFosterParenting(this.openElements.current);
    }
    _findFosterParentingLocation() {
      let A = {
        parent: null,
        beforeElement: null
      };
      for (let B = this.openElements.stackTop; B >= 0; B--) {
        let Q = this.openElements.items[B];
        let Z = this.treeAdapter.getTagName(Q);
        let G = this.treeAdapter.getNamespaceURI(Q);
        if (Z === e.TEMPLATE && G === hB.HTML) {
          A.parent = this.treeAdapter.getTemplateContent(Q);
          break;
        } else if (Z === e.TABLE) {
          A.parent = this.treeAdapter.getParentNode(Q);
          if (A.parent) {
            A.beforeElement = Q;
          } else {
            A.parent = this.openElements.items[B - 1];
          }
          break;
        }
      }
      if (!A.parent) {
        A.parent = this.openElements.items[0];
      }
      return A;
    }
    _fosterParentElement(A) {
      let B = this._findFosterParentingLocation();
      if (B.beforeElement) {
        this.treeAdapter.insertBefore(B.parent, A, B.beforeElement);
      } else {
        this.treeAdapter.appendChild(B.parent, A);
      }
    }
    _fosterParentText(A) {
      let B = this._findFosterParentingLocation();
      if (B.beforeElement) {
        this.treeAdapter.insertTextBefore(B.parent, A, B.beforeElement);
      } else {
        this.treeAdapter.insertText(B.parent, A);
      }
    }
    _isSpecialElement(A) {
      let B = this.treeAdapter.getTagName(A);
      let Q = this.treeAdapter.getNamespaceURI(A);
      return ru.SPECIAL_ELEMENTS[Q][B];
    }
  }
  Je2.exports = Ge2;
  function fO6(A, B) {
    let Q = A.activeFormattingElements.getElementEntryInScopeWithTagName(B.tagName);
    if (Q) {
      if (!A.openElements.contains(Q.element)) {
        A.activeFormattingElements.removeEntry(Q);
        Q = null;
      } else if (!A.openElements.hasInScope(B.tagName)) {
        Q = null;
      }
    } else {
      Rw(A, B);
    }
    return Q;
  }
  function hO6(A, B) {
    let Q = null;
    for (let Z = A.openElements.stackTop; Z >= 0; Z--) {
      let G = A.openElements.items[Z];
      if (G === B.element) {
        break;
      }
      if (A._isSpecialElement(G)) {
        Q = G;
      }
    }
    if (!Q) {
      A.openElements.popUntilElementPopped(B.element);
      A.activeFormattingElements.removeEntry(B);
    }
    return Q;
  }
  function gO6(A, B, Q) {
    let Z = B;
    let G = A.openElements.getCommonAncestor(B);
    for (let Y = 0, I = G; I !== Q; Y++, I = G) {
      G = A.openElements.getCommonAncestor(I);
      let W = A.activeFormattingElements.getElementEntry(I);
      let J = W && Y >= 3;
      if (!W || J) {
        if (J) {
          A.activeFormattingElements.removeEntry(W);
        }
        A.openElements.remove(I);
      } else {
        I = uO6(A, W);
        if (Z === B) {
          A.activeFormattingElements.bookmark = W;
        }
        A.treeAdapter.detachNode(Z);
        A.treeAdapter.appendChild(I, Z);
        Z = I;
      }
    }
    return Z;
  }
  function uO6(A, B) {
    let Q = A.treeAdapter.getNamespaceURI(B.element);
    let Z = A.treeAdapter.createElement(B.token.tagName, Q, B.token.attrs);
    A.openElements.replace(B.element, Z);
    B.element = Z;
    return Z;
  }
  function mO6(A, B, Q) {
    if (A._isElementCausesFosterParenting(B)) {
      A._fosterParentElement(Q);
    } else {
      let Z = A.treeAdapter.getTagName(B);
      let G = A.treeAdapter.getNamespaceURI(B);
      if (Z === e.TEMPLATE && G === hB.HTML) {
        B = A.treeAdapter.getTemplateContent(B);
      }
      A.treeAdapter.appendChild(B, Q);
    }
  }
  function dO6(A, B, Q) {
    let Z = A.treeAdapter.getNamespaceURI(Q.element);
    let G = Q.token;
    let Y = A.treeAdapter.createElement(G.tagName, Z, G.attrs);
    A._adoptNodes(B, Y);
    A.treeAdapter.appendChild(B, Y);
    A.activeFormattingElements.insertElementAfterBookmark(Y, Q.token);
    A.activeFormattingElements.removeEntry(Q);
    A.openElements.remove(Q.element);
    A.openElements.insertAfter(B, Y);
  }
  function Ox(A, B) {
    let Q;
    for (let Z = 0; Z < 8; Z++) {
      Q = fO6(A, B, Q);
      if (!Q) {
        break;
      }
      let G = hO6(A, Q);
      if (!G) {
        break;
      }
      A.activeFormattingElements.bookmark = Q;
      let Y = gO6(A, G, Q.element);
      let I = A.openElements.getCommonAncestor(Q.element);
      A.treeAdapter.detachNode(Y);
      mO6(A, I, Y);
      dO6(A, G, Q);
    }
  }
  function u6() {}
  function ej1(A) {
    A._err(GX.misplacedDoctype);
  }
  function pI(A, B) {
    A._appendCommentNode(B, A.openElements.currentTmplContent || A.openElements.current);
  }
  function cO6(A, B) {
    A._appendCommentNode(B, A.openElements.items[0]);
  }
  function st2(A, B) {
    A._appendCommentNode(B, A.document);
  }
  function BH(A, B) {
    A._insertCharacters(B);
  }
  function GZ1(A) {
    A.stopped = true;
  }
  function lO6(A, B) {
    A._setDocumentType(B);
    let Q = B.forceQuirks ? ru.DOCUMENT_MODE.QUIRKS : at2.getDocumentMode(B);
    if (!at2.isConforming(B)) {
      A._err(GX.nonConformingDoctype);
    }
    A.treeAdapter.setDocumentMode(A.document, Q);
    A.insertionMode = "BEFORE_HTML_MODE";
  }
  function YZ1(A, B) {
    A._err(GX.missingDoctype, {
      beforeToken: true
    });
    A.treeAdapter.setDocumentMode(A.document, ru.DOCUMENT_MODE.QUIRKS);
    A.insertionMode = "BEFORE_HTML_MODE";
    A._processToken(B);
  }
  function pO6(A, B) {
    if (B.tagName === e.HTML) {
      A._insertElement(B, hB.HTML);
      A.insertionMode = "BEFORE_HEAD_MODE";
    } else {
      WZ1(A, B);
    }
  }
  function iO6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML || Q === e.HEAD || Q === e.BODY || Q === e.BR) {
      WZ1(A, B);
    }
  }
  function WZ1(A, B) {
    A._insertFakeRootElement();
    A.insertionMode = "BEFORE_HEAD_MODE";
    A._processToken(B);
  }
  function nO6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.HEAD) {
      A._insertElement(B, hB.HTML);
      A.headElement = A.openElements.current;
      A.insertionMode = "IN_HEAD_MODE";
    } else {
      JZ1(A, B);
    }
  }
  function aO6(A, B) {
    let Q = B.tagName;
    if (Q === e.HEAD || Q === e.BODY || Q === e.HTML || Q === e.BR) {
      JZ1(A, B);
    } else {
      A._err(GX.endTagWithoutMatchingOpenElement);
    }
  }
  function JZ1(A, B) {
    A._insertFakeElement(e.HEAD);
    A.headElement = A.openElements.current;
    A.insertionMode = "IN_HEAD_MODE";
    A._processToken(B);
  }
  function dW(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.BASE || Q === e.BASEFONT || Q === e.BGSOUND || Q === e.LINK || Q === e.META) {
      A._appendElement(B, hB.HTML);
      B.ackSelfClosing = true;
    } else if (Q === e.TITLE) {
      A._switchToTextParsing(B, C0.MODE.RCDATA);
    } else if (Q === e.NOSCRIPT) {
      if (A.options.scriptingEnabled) {
        A._switchToTextParsing(B, C0.MODE.RAWTEXT);
      } else {
        A._insertElement(B, hB.HTML);
        A.insertionMode = "IN_HEAD_NO_SCRIPT_MODE";
      }
    } else if (Q === e.NOFRAMES || Q === e.STYLE) {
      A._switchToTextParsing(B, C0.MODE.RAWTEXT);
    } else if (Q === e.SCRIPT) {
      A._switchToTextParsing(B, C0.MODE.SCRIPT_DATA);
    } else if (Q === e.TEMPLATE) {
      A._insertTemplate(B, hB.HTML);
      A.activeFormattingElements.insertMarker();
      A.framesetOk = false;
      A.insertionMode = "IN_TEMPLATE_MODE";
      A._pushTmplInsertionMode("IN_TEMPLATE_MODE");
    } else if (Q === e.HEAD) {
      A._err(GX.misplacedStartTagForHeadElement);
    } else {
      XZ1(A, B);
    }
  }
  function ou(A, B) {
    let Q = B.tagName;
    if (Q === e.HEAD) {
      A.openElements.pop();
      A.insertionMode = "AFTER_HEAD_MODE";
    } else if (Q === e.BODY || Q === e.BR || Q === e.HTML) {
      XZ1(A, B);
    } else if (Q === e.TEMPLATE) {
      if (A.openElements.tmplCount > 0) {
        A.openElements.generateImpliedEndTagsThoroughly();
        if (A.openElements.currentTagName !== e.TEMPLATE) {
          A._err(GX.closingOfElementWithOpenChildElements);
        }
        A.openElements.popUntilTagNamePopped(e.TEMPLATE);
        A.activeFormattingElements.clearToLastMarker();
        A._popTmplInsertionMode();
        A._resetInsertionMode();
      } else {
        A._err(GX.endTagWithoutMatchingOpenElement);
      }
    } else {
      A._err(GX.endTagWithoutMatchingOpenElement);
    }
  }
  function XZ1(A, B) {
    A.openElements.pop();
    A.insertionMode = "AFTER_HEAD_MODE";
    A._processToken(B);
  }
  function sO6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.BASEFONT || Q === e.BGSOUND || Q === e.HEAD || Q === e.LINK || Q === e.META || Q === e.NOFRAMES || Q === e.STYLE) {
      dW(A, B);
    } else if (Q === e.NOSCRIPT) {
      A._err(GX.nestedNoscriptInHead);
    } else {
      FZ1(A, B);
    }
  }
  function rO6(A, B) {
    let Q = B.tagName;
    if (Q === e.NOSCRIPT) {
      A.openElements.pop();
      A.insertionMode = "IN_HEAD_MODE";
    } else if (Q === e.BR) {
      FZ1(A, B);
    } else {
      A._err(GX.endTagWithoutMatchingOpenElement);
    }
  }
  function FZ1(A, B) {
    let Q = B.type === C0.EOF_TOKEN ? GX.openElementsLeftAfterEof : GX.disallowedContentInNoscriptInHead;
    A._err(Q);
    A.openElements.pop();
    A.insertionMode = "IN_HEAD_MODE";
    A._processToken(B);
  }
  function oO6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.BODY) {
      A._insertElement(B, hB.HTML);
      A.framesetOk = false;
      A.insertionMode = "IN_BODY_MODE";
    } else if (Q === e.FRAMESET) {
      A._insertElement(B, hB.HTML);
      A.insertionMode = "IN_FRAMESET_MODE";
    } else if (Q === e.BASE || Q === e.BASEFONT || Q === e.BGSOUND || Q === e.LINK || Q === e.META || Q === e.NOFRAMES || Q === e.SCRIPT || Q === e.STYLE || Q === e.TEMPLATE || Q === e.TITLE) {
      A._err(GX.abandonedHeadElementChild);
      A.openElements.push(A.headElement);
      dW(A, B);
      A.openElements.remove(A.headElement);
    } else if (Q === e.HEAD) {
      A._err(GX.misplacedStartTagForHeadElement);
    } else {
      VZ1(A, B);
    }
  }
  function tO6(A, B) {
    let Q = B.tagName;
    if (Q === e.BODY || Q === e.HTML || Q === e.BR) {
      VZ1(A, B);
    } else if (Q === e.TEMPLATE) {
      ou(A, B);
    } else {
      A._err(GX.endTagWithoutMatchingOpenElement);
    }
  }
  function VZ1(A, B) {
    A._insertFakeElement(e.BODY);
    A.insertionMode = "IN_BODY_MODE";
    A._processToken(B);
  }
  function su(A, B) {
    A._reconstructActiveFormattingElements();
    A._insertCharacters(B);
  }
  function Ay1(A, B) {
    A._reconstructActiveFormattingElements();
    A._insertCharacters(B);
    A.framesetOk = false;
  }
  function eO6(A, B) {
    if (A.openElements.tmplCount === 0) {
      A.treeAdapter.adoptAttributes(A.openElements.items[0], B.attrs);
    }
  }
  function AR6(A, B) {
    let Q = A.openElements.tryPeekProperlyNestedBodyElement();
    if (Q && A.openElements.tmplCount === 0) {
      A.framesetOk = false;
      A.treeAdapter.adoptAttributes(Q, B.attrs);
    }
  }
  function BR6(A, B) {
    let Q = A.openElements.tryPeekProperlyNestedBodyElement();
    if (A.framesetOk && Q) {
      A.treeAdapter.detachNode(Q);
      A.openElements.popAllUpToHtmlElement();
      A._insertElement(B, hB.HTML);
      A.insertionMode = "IN_FRAMESET_MODE";
    }
  }
  function kP(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._insertElement(B, hB.HTML);
  }
  function QR6(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    let Q = A.openElements.currentTagName;
    if (Q === e.H1 || Q === e.H2 || Q === e.H3 || Q === e.H4 || Q === e.H5 || Q === e.H6) {
      A.openElements.pop();
    }
    A._insertElement(B, hB.HTML);
  }
  function rt2(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._insertElement(B, hB.HTML);
    A.skipNextNewLine = true;
    A.framesetOk = false;
  }
  function ZR6(A, B) {
    let Q = A.openElements.tmplCount > 0;
    if (!A.formElement || Q) {
      if (A.openElements.hasInButtonScope(e.P)) {
        A._closePElement();
      }
      A._insertElement(B, hB.HTML);
      if (!Q) {
        A.formElement = A.openElements.current;
      }
    }
  }
  function GR6(A, B) {
    A.framesetOk = false;
    let Q = B.tagName;
    for (let Z = A.openElements.stackTop; Z >= 0; Z--) {
      let G = A.openElements.items[Z];
      let Y = A.treeAdapter.getTagName(G);
      let I = null;
      if (Q === e.LI && Y === e.LI) {
        I = e.LI;
      } else if ((Q === e.DD || Q === e.DT) && (Y === e.DD || Y === e.DT)) {
        I = Y;
      }
      if (I) {
        A.openElements.generateImpliedEndTagsWithExclusion(I);
        A.openElements.popUntilTagNamePopped(I);
        break;
      }
      if (Y !== e.ADDRESS && Y !== e.DIV && Y !== e.P && A._isSpecialElement(G)) {
        break;
      }
    }
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._insertElement(B, hB.HTML);
  }
  function YR6(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._insertElement(B, hB.HTML);
    A.tokenizer.state = C0.MODE.PLAINTEXT;
  }
  function IR6(A, B) {
    if (A.openElements.hasInScope(e.BUTTON)) {
      A.openElements.generateImpliedEndTags();
      A.openElements.popUntilTagNamePopped(e.BUTTON);
    }
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
    A.framesetOk = false;
  }
  function WR6(A, B) {
    let Q = A.activeFormattingElements.getElementEntryInScopeWithTagName(e.A);
    if (Q) {
      Ox(A, B);
      A.openElements.remove(Q.element);
      A.activeFormattingElements.removeEntry(Q);
    }
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
    A.activeFormattingElements.pushElement(A.openElements.current, B);
  }
  function We(A, B) {
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
    A.activeFormattingElements.pushElement(A.openElements.current, B);
  }
  function JR6(A, B) {
    A._reconstructActiveFormattingElements();
    if (A.openElements.hasInScope(e.NOBR)) {
      Ox(A, B);
      A._reconstructActiveFormattingElements();
    }
    A._insertElement(B, hB.HTML);
    A.activeFormattingElements.pushElement(A.openElements.current, B);
  }
  function ot2(A, B) {
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
    A.activeFormattingElements.insertMarker();
    A.framesetOk = false;
  }
  function XR6(A, B) {
    if (A.treeAdapter.getDocumentMode(A.document) !== ru.DOCUMENT_MODE.QUIRKS && A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._insertElement(B, hB.HTML);
    A.framesetOk = false;
    A.insertionMode = "IN_TABLE_MODE";
  }
  function Je(A, B) {
    A._reconstructActiveFormattingElements();
    A._appendElement(B, hB.HTML);
    A.framesetOk = false;
    B.ackSelfClosing = true;
  }
  function FR6(A, B) {
    A._reconstructActiveFormattingElements();
    A._appendElement(B, hB.HTML);
    let Q = C0.getTokenAttr(B, Ze2.TYPE);
    if (!Q || Q.toLowerCase() !== "hidden") {
      A.framesetOk = false;
    }
    B.ackSelfClosing = true;
  }
  function tt2(A, B) {
    A._appendElement(B, hB.HTML);
    B.ackSelfClosing = true;
  }
  function VR6(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._appendElement(B, hB.HTML);
    A.framesetOk = false;
    A.ackSelfClosing = true;
  }
  function KR6(A, B) {
    B.tagName = e.IMG;
    Je(A, B);
  }
  function HR6(A, B) {
    A._insertElement(B, hB.HTML);
    A.skipNextNewLine = true;
    A.tokenizer.state = C0.MODE.RCDATA;
    A.originalInsertionMode = A.insertionMode;
    A.framesetOk = false;
    A.insertionMode = "TEXT_MODE";
  }
  function zR6(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._reconstructActiveFormattingElements();
    A.framesetOk = false;
    A._switchToTextParsing(B, C0.MODE.RAWTEXT);
  }
  function DR6(A, B) {
    A.framesetOk = false;
    A._switchToTextParsing(B, C0.MODE.RAWTEXT);
  }
  function et2(A, B) {
    A._switchToTextParsing(B, C0.MODE.RAWTEXT);
  }
  function CR6(A, B) {
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
    A.framesetOk = false;
    if (A.insertionMode === "IN_TABLE_MODE" || A.insertionMode === "IN_CAPTION_MODE" || A.insertionMode === "IN_TABLE_BODY_MODE" || A.insertionMode === "IN_ROW_MODE" || A.insertionMode === "IN_CELL_MODE") {
      A.insertionMode = "IN_SELECT_IN_TABLE_MODE";
    } else {
      A.insertionMode = "IN_SELECT_MODE";
    }
  }
  function Ae2(A, B) {
    if (A.openElements.currentTagName === e.OPTION) {
      A.openElements.pop();
    }
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
  }
  function Be2(A, B) {
    if (A.openElements.hasInScope(e.RUBY)) {
      A.openElements.generateImpliedEndTags();
    }
    A._insertElement(B, hB.HTML);
  }
  function UR6(A, B) {
    if (A.openElements.hasInScope(e.RUBY)) {
      A.openElements.generateImpliedEndTagsWithExclusion(e.RTC);
    }
    A._insertElement(B, hB.HTML);
  }
  function ER6(A, B) {
    if (A.openElements.hasInButtonScope(e.P)) {
      A._closePElement();
    }
    A._insertElement(B, hB.HTML);
  }
  function $R6(A, B) {
    A._reconstructActiveFormattingElements();
    CM.adjustTokenMathMLAttrs(B);
    CM.adjustTokenXMLAttrs(B);
    if (B.selfClosing) {
      A._appendElement(B, hB.MATHML);
    } else {
      A._insertElement(B, hB.MATHML);
    }
    B.ackSelfClosing = true;
  }
  function wR6(A, B) {
    A._reconstructActiveFormattingElements();
    CM.adjustTokenSVGAttrs(B);
    CM.adjustTokenXMLAttrs(B);
    if (B.selfClosing) {
      A._appendElement(B, hB.SVG);
    } else {
      A._insertElement(B, hB.SVG);
    }
    B.ackSelfClosing = true;
  }
  function hU(A, B) {
    A._reconstructActiveFormattingElements();
    A._insertElement(B, hB.HTML);
  }
  function QH(A, B) {
    let Q = B.tagName;
    switch (Q.length) {
      case 1:
        if (Q === e.I || Q === e.S || Q === e.B || Q === e.U) {
          We(A, B);
        } else if (Q === e.P) {
          kP(A, B);
        } else if (Q === e.A) {
          WR6(A, B);
        } else {
          hU(A, B);
        }
        break;
      case 2:
        if (Q === e.DL || Q === e.OL || Q === e.UL) {
          kP(A, B);
        } else if (Q === e.H1 || Q === e.H2 || Q === e.H3 || Q === e.H4 || Q === e.H5 || Q === e.H6) {
          QR6(A, B);
        } else if (Q === e.LI || Q === e.DD || Q === e.DT) {
          GR6(A, B);
        } else if (Q === e.EM || Q === e.TT) {
          We(A, B);
        } else if (Q === e.BR) {
          Je(A, B);
        } else if (Q === e.HR) {
          VR6(A, B);
        } else if (Q === e.RB) {
          Be2(A, B);
        } else if (Q === e.RT || Q === e.RP) {
          UR6(A, B);
        } else if (Q !== e.TH && Q !== e.TD && Q !== e.TR) {
          hU(A, B);
        }
        break;
      case 3:
        if (Q === e.DIV || Q === e.DIR || Q === e.NAV) {
          kP(A, B);
        } else if (Q === e.PRE) {
          rt2(A, B);
        } else if (Q === e.BIG) {
          We(A, B);
        } else if (Q === e.IMG || Q === e.WBR) {
          Je(A, B);
        } else if (Q === e.XMP) {
          zR6(A, B);
        } else if (Q === e.SVG) {
          wR6(A, B);
        } else if (Q === e.RTC) {
          Be2(A, B);
        } else if (Q !== e.COL) {
          hU(A, B);
        }
        break;
      case 4:
        if (Q === e.HTML) {
          eO6(A, B);
        } else if (Q === e.BASE || Q === e.LINK || Q === e.META) {
          dW(A, B);
        } else if (Q === e.BODY) {
          AR6(A, B);
        } else if (Q === e.MAIN || Q === e.MENU) {
          kP(A, B);
        } else if (Q === e.FORM) {
          ZR6(A, B);
        } else if (Q === e.CODE || Q === e.FONT) {
          We(A, B);
        } else if (Q === e.NOBR) {
          JR6(A, B);
        } else if (Q === e.AREA) {
          Je(A, B);
        } else if (Q === e.MATH) {
          $R6(A, B);
        } else if (Q === e.MENU) {
          ER6(A, B);
        } else if (Q !== e.HEAD) {
          hU(A, B);
        }
        break;
      case 5:
        if (Q === e.STYLE || Q === e.TITLE) {
          dW(A, B);
        } else if (Q === e.ASIDE) {
          kP(A, B);
        } else if (Q === e.SMALL) {
          We(A, B);
        } else if (Q === e.TABLE) {
          XR6(A, B);
        } else if (Q === e.EMBED) {
          Je(A, B);
        } else if (Q === e.INPUT) {
          FR6(A, B);
        } else if (Q === e.PARAM || Q === e.TRACK) {
          tt2(A, B);
        } else if (Q === e.IMAGE) {
          KR6(A, B);
        } else if (Q !== e.FRAME && Q !== e.TBODY && Q !== e.TFOOT && Q !== e.THEAD) {
          hU(A, B);
        }
        break;
      case 6:
        if (Q === e.SCRIPT) {
          dW(A, B);
        } else if (Q === e.CENTER || Q === e.FIGURE || Q === e.FOOTER || Q === e.HEADER || Q === e.HGROUP || Q === e.DIALOG) {
          kP(A, B);
        } else if (Q === e.BUTTON) {
          IR6(A, B);
        } else if (Q === e.STRIKE || Q === e.STRONG) {
          We(A, B);
        } else if (Q === e.APPLET || Q === e.OBJECT) {
          ot2(A, B);
        } else if (Q === e.KEYGEN) {
          Je(A, B);
        } else if (Q === e.SOURCE) {
          tt2(A, B);
        } else if (Q === e.IFRAME) {
          DR6(A, B);
        } else if (Q === e.SELECT) {
          CR6(A, B);
        } else if (Q === e.OPTION) {
          Ae2(A, B);
        } else {
          hU(A, B);
        }
        break;
      case 7:
        if (Q === e.BGSOUND) {
          dW(A, B);
        } else if (Q === e.DETAILS || Q === e.ADDRESS || Q === e.ARTICLE || Q === e.SECTION || Q === e.SUMMARY) {
          kP(A, B);
        } else if (Q === e.LISTING) {
          rt2(A, B);
        } else if (Q === e.MARQUEE) {
          ot2(A, B);
        } else if (Q === e.NOEMBED) {
          et2(A, B);
        } else if (Q !== e.CAPTION) {
          hU(A, B);
        }
        break;
      case 8:
        if (Q === e.BASEFONT) {
          dW(A, B);
        } else if (Q === e.FRAMESET) {
          BR6(A, B);
        } else if (Q === e.FIELDSET) {
          kP(A, B);
        } else if (Q === e.TEXTAREA) {
          HR6(A, B);
        } else if (Q === e.TEMPLATE) {
          dW(A, B);
        } else if (Q === e.NOSCRIPT) {
          if (A.options.scriptingEnabled) {
            et2(A, B);
          } else {
            hU(A, B);
          }
        } else if (Q === e.OPTGROUP) {
          Ae2(A, B);
        } else if (Q !== e.COLGROUP) {
          hU(A, B);
        }
        break;
      case 9:
        if (Q === e.PLAINTEXT) {
          YR6(A, B);
        } else {
          hU(A, B);
        }
        break;
      case 10:
        if (Q === e.BLOCKQUOTE || Q === e.FIGCAPTION) {
          kP(A, B);
        } else {
          hU(A, B);
        }
        break;
      default:
        hU(A, B);
    }
  }
  function qR6(A) {
    if (A.openElements.hasInScope(e.BODY)) {
      A.insertionMode = "AFTER_BODY_MODE";
    }
  }
  function NR6(A, B) {
    if (A.openElements.hasInScope(e.BODY)) {
      A.insertionMode = "AFTER_BODY_MODE";
      A._processToken(B);
    }
  }
  function Mx(A, B) {
    let Q = B.tagName;
    if (A.openElements.hasInScope(Q)) {
      A.openElements.generateImpliedEndTags();
      A.openElements.popUntilTagNamePopped(Q);
    }
  }
  function LR6(A) {
    let B = A.openElements.tmplCount > 0;
    let Q = A.formElement;
    if (!B) {
      A.formElement = null;
    }
    if ((Q || B) && A.openElements.hasInScope(e.FORM)) {
      A.openElements.generateImpliedEndTags();
      if (B) {
        A.openElements.popUntilTagNamePopped(e.FORM);
      } else {
        A.openElements.remove(Q);
      }
    }
  }
  function MR6(A) {
    if (!A.openElements.hasInButtonScope(e.P)) {
      A._insertFakeElement(e.P);
    }
    A._closePElement();
  }
  function OR6(A) {
    if (A.openElements.hasInListItemScope(e.LI)) {
      A.openElements.generateImpliedEndTagsWithExclusion(e.LI);
      A.openElements.popUntilTagNamePopped(e.LI);
    }
  }
  function RR6(A, B) {
    let Q = B.tagName;
    if (A.openElements.hasInScope(Q)) {
      A.openElements.generateImpliedEndTagsWithExclusion(Q);
      A.openElements.popUntilTagNamePopped(Q);
    }
  }
  function TR6(A) {
    if (A.openElements.hasNumberedHeaderInScope()) {
      A.openElements.generateImpliedEndTags();
      A.openElements.popUntilNumberedHeaderPopped();
    }
  }
  function Qe2(A, B) {
    let Q = B.tagName;
    if (A.openElements.hasInScope(Q)) {
      A.openElements.generateImpliedEndTags();
      A.openElements.popUntilTagNamePopped(Q);
      A.activeFormattingElements.clearToLastMarker();
    }
  }
  function PR6(A) {
    A._reconstructActiveFormattingElements();
    A._insertFakeElement(e.BR);
    A.openElements.pop();
    A.framesetOk = false;
  }
  function Rw(A, B) {
    let Q = B.tagName;
    for (let Z = A.openElements.stackTop; Z > 0; Z--) {
      let G = A.openElements.items[Z];
      if (A.treeAdapter.getTagName(G) === Q) {
        A.openElements.generateImpliedEndTagsWithExclusion(Q);
        A.openElements.popUntilElementPopped(G);
        break;
      }
      if (A._isSpecialElement(G)) {
        break;
      }
    }
  }
  function xH0(A, B) {
    let Q = B.tagName;
    switch (Q.length) {
      case 1:
        if (Q === e.A || Q === e.B || Q === e.I || Q === e.S || Q === e.U) {
          Ox(A, B);
        } else if (Q === e.P) {
          MR6(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 2:
        if (Q === e.DL || Q === e.UL || Q === e.OL) {
          Mx(A, B);
        } else if (Q === e.LI) {
          OR6(A, B);
        } else if (Q === e.DD || Q === e.DT) {
          RR6(A, B);
        } else if (Q === e.H1 || Q === e.H2 || Q === e.H3 || Q === e.H4 || Q === e.H5 || Q === e.H6) {
          TR6(A, B);
        } else if (Q === e.BR) {
          PR6(A, B);
        } else if (Q === e.EM || Q === e.TT) {
          Ox(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 3:
        if (Q === e.BIG) {
          Ox(A, B);
        } else if (Q === e.DIR || Q === e.DIV || Q === e.NAV || Q === e.PRE) {
          Mx(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 4:
        if (Q === e.BODY) {
          qR6(A, B);
        } else if (Q === e.HTML) {
          NR6(A, B);
        } else if (Q === e.FORM) {
          LR6(A, B);
        } else if (Q === e.CODE || Q === e.FONT || Q === e.NOBR) {
          Ox(A, B);
        } else if (Q === e.MAIN || Q === e.MENU) {
          Mx(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 5:
        if (Q === e.ASIDE) {
          Mx(A, B);
        } else if (Q === e.SMALL) {
          Ox(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 6:
        if (Q === e.CENTER || Q === e.FIGURE || Q === e.FOOTER || Q === e.HEADER || Q === e.HGROUP || Q === e.DIALOG) {
          Mx(A, B);
        } else if (Q === e.APPLET || Q === e.OBJECT) {
          Qe2(A, B);
        } else if (Q === e.STRIKE || Q === e.STRONG) {
          Ox(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 7:
        if (Q === e.ADDRESS || Q === e.ARTICLE || Q === e.DETAILS || Q === e.SECTION || Q === e.SUMMARY || Q === e.LISTING) {
          Mx(A, B);
        } else if (Q === e.MARQUEE) {
          Qe2(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 8:
        if (Q === e.FIELDSET) {
          Mx(A, B);
        } else if (Q === e.TEMPLATE) {
          ou(A, B);
        } else {
          Rw(A, B);
        }
        break;
      case 10:
        if (Q === e.BLOCKQUOTE || Q === e.FIGCAPTION) {
          Mx(A, B);
        } else {
          Rw(A, B);
        }
        break;
      default:
        Rw(A, B);
    }
  }
  function _P(A, B) {
    if (A.tmplInsertionModeStackTop > -1) {
      We2(A, B);
    } else {
      A.stopped = true;
    }
  }
  function SR6(A, B) {
    if (B.tagName === e.SCRIPT) {
      A.pendingScript = A.openElements.current;
    }
    A.openElements.pop();
    A.insertionMode = A.originalInsertionMode;
  }
  function jR6(A, B) {
    A._err(GX.eofInElementThatCanContainOnlyText);
    A.openElements.pop();
    A.insertionMode = A.originalInsertionMode;
    A._processToken(B);
  }
  function xP(A, B) {
    let Q = A.openElements.currentTagName;
    if (Q === e.TABLE || Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD || Q === e.TR) {
      A.pendingCharacterTokens = [];
      A.hasNonWhitespacePendingCharacterToken = false;
      A.originalInsertionMode = A.insertionMode;
      A.insertionMode = "IN_TABLE_TEXT_MODE";
      A._processToken(B);
    } else {
      gU(A, B);
    }
  }
  function yR6(A, B) {
    A.openElements.clearBackToTableContext();
    A.activeFormattingElements.insertMarker();
    A._insertElement(B, hB.HTML);
    A.insertionMode = "IN_CAPTION_MODE";
  }
  function kR6(A, B) {
    A.openElements.clearBackToTableContext();
    A._insertElement(B, hB.HTML);
    A.insertionMode = "IN_COLUMN_GROUP_MODE";
  }
  function _R6(A, B) {
    A.openElements.clearBackToTableContext();
    A._insertFakeElement(e.COLGROUP);
    A.insertionMode = "IN_COLUMN_GROUP_MODE";
    A._processToken(B);
  }
  function xR6(A, B) {
    A.openElements.clearBackToTableContext();
    A._insertElement(B, hB.HTML);
    A.insertionMode = "IN_TABLE_BODY_MODE";
  }
  function vR6(A, B) {
    A.openElements.clearBackToTableContext();
    A._insertFakeElement(e.TBODY);
    A.insertionMode = "IN_TABLE_BODY_MODE";
    A._processToken(B);
  }
  function bR6(A, B) {
    if (A.openElements.hasInTableScope(e.TABLE)) {
      A.openElements.popUntilTagNamePopped(e.TABLE);
      A._resetInsertionMode();
      A._processToken(B);
    }
  }
  function fR6(A, B) {
    let Q = C0.getTokenAttr(B, Ze2.TYPE);
    if (Q && Q.toLowerCase() === "hidden") {
      A._appendElement(B, hB.HTML);
    } else {
      gU(A, B);
    }
    B.ackSelfClosing = true;
  }
  function hR6(A, B) {
    if (!A.formElement && A.openElements.tmplCount === 0) {
      A._insertElement(B, hB.HTML);
      A.formElement = A.openElements.current;
      A.openElements.pop();
    }
  }
  function vH0(A, B) {
    let Q = B.tagName;
    switch (Q.length) {
      case 2:
        if (Q === e.TD || Q === e.TH || Q === e.TR) {
          vR6(A, B);
        } else {
          gU(A, B);
        }
        break;
      case 3:
        if (Q === e.COL) {
          _R6(A, B);
        } else {
          gU(A, B);
        }
        break;
      case 4:
        if (Q === e.FORM) {
          hR6(A, B);
        } else {
          gU(A, B);
        }
        break;
      case 5:
        if (Q === e.TABLE) {
          bR6(A, B);
        } else if (Q === e.STYLE) {
          dW(A, B);
        } else if (Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD) {
          xR6(A, B);
        } else if (Q === e.INPUT) {
          fR6(A, B);
        } else {
          gU(A, B);
        }
        break;
      case 6:
        if (Q === e.SCRIPT) {
          dW(A, B);
        } else {
          gU(A, B);
        }
        break;
      case 7:
        if (Q === e.CAPTION) {
          yR6(A, B);
        } else {
          gU(A, B);
        }
        break;
      case 8:
        if (Q === e.COLGROUP) {
          kR6(A, B);
        } else if (Q === e.TEMPLATE) {
          dW(A, B);
        } else {
          gU(A, B);
        }
        break;
      default:
        gU(A, B);
    }
  }
  function bH0(A, B) {
    let Q = B.tagName;
    if (Q === e.TABLE) {
      if (A.openElements.hasInTableScope(e.TABLE)) {
        A.openElements.popUntilTagNamePopped(e.TABLE);
        A._resetInsertionMode();
      }
    } else if (Q === e.TEMPLATE) {
      ou(A, B);
    } else if (Q !== e.BODY && Q !== e.CAPTION && Q !== e.COL && Q !== e.COLGROUP && Q !== e.HTML && Q !== e.TBODY && Q !== e.TD && Q !== e.TFOOT && Q !== e.TH && Q !== e.THEAD && Q !== e.TR) {
      gU(A, B);
    }
  }
  function gU(A, B) {
    let Q = A.fosterParentingEnabled;
    A.fosterParentingEnabled = true;
    A._processTokenInBodyMode(B);
    A.fosterParentingEnabled = Q;
  }
  function gR6(A, B) {
    A.pendingCharacterTokens.push(B);
  }
  function uR6(A, B) {
    A.pendingCharacterTokens.push(B);
    A.hasNonWhitespacePendingCharacterToken = true;
  }
  function IZ1(A, B) {
    let Q = 0;
    if (A.hasNonWhitespacePendingCharacterToken) {
      for (; Q < A.pendingCharacterTokens.length; Q++) {
        gU(A, A.pendingCharacterTokens[Q]);
      }
    } else {
      for (; Q < A.pendingCharacterTokens.length; Q++) {
        A._insertCharacters(A.pendingCharacterTokens[Q]);
      }
    }
    A.insertionMode = A.originalInsertionMode;
    A._processToken(B);
  }
  function mR6(A, B) {
    let Q = B.tagName;
    if (Q === e.CAPTION || Q === e.COL || Q === e.COLGROUP || Q === e.TBODY || Q === e.TD || Q === e.TFOOT || Q === e.TH || Q === e.THEAD || Q === e.TR) {
      if (A.openElements.hasInTableScope(e.CAPTION)) {
        A.openElements.generateImpliedEndTags();
        A.openElements.popUntilTagNamePopped(e.CAPTION);
        A.activeFormattingElements.clearToLastMarker();
        A.insertionMode = "IN_TABLE_MODE";
        A._processToken(B);
      }
    } else {
      QH(A, B);
    }
  }
  function dR6(A, B) {
    let Q = B.tagName;
    if (Q === e.CAPTION || Q === e.TABLE) {
      if (A.openElements.hasInTableScope(e.CAPTION)) {
        A.openElements.generateImpliedEndTags();
        A.openElements.popUntilTagNamePopped(e.CAPTION);
        A.activeFormattingElements.clearToLastMarker();
        A.insertionMode = "IN_TABLE_MODE";
        if (Q === e.TABLE) {
          A._processToken(B);
        }
      }
    } else if (Q !== e.BODY && Q !== e.COL && Q !== e.COLGROUP && Q !== e.HTML && Q !== e.TBODY && Q !== e.TD && Q !== e.TFOOT && Q !== e.TH && Q !== e.THEAD && Q !== e.TR) {
      xH0(A, B);
    }
  }
  function cR6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.COL) {
      A._appendElement(B, hB.HTML);
      B.ackSelfClosing = true;
    } else if (Q === e.TEMPLATE) {
      dW(A, B);
    } else {
      Qy1(A, B);
    }
  }
  function lR6(A, B) {
    let Q = B.tagName;
    if (Q === e.COLGROUP) {
      if (A.openElements.currentTagName === e.COLGROUP) {
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_MODE";
      }
    } else if (Q === e.TEMPLATE) {
      ou(A, B);
    } else if (Q !== e.COL) {
      Qy1(A, B);
    }
  }
  function Qy1(A, B) {
    if (A.openElements.currentTagName === e.COLGROUP) {
      A.openElements.pop();
      A.insertionMode = "IN_TABLE_MODE";
      A._processToken(B);
    }
  }
  function pR6(A, B) {
    let Q = B.tagName;
    if (Q === e.TR) {
      A.openElements.clearBackToTableBodyContext();
      A._insertElement(B, hB.HTML);
      A.insertionMode = "IN_ROW_MODE";
    } else if (Q === e.TH || Q === e.TD) {
      A.openElements.clearBackToTableBodyContext();
      A._insertFakeElement(e.TR);
      A.insertionMode = "IN_ROW_MODE";
      A._processToken(B);
    } else if (Q === e.CAPTION || Q === e.COL || Q === e.COLGROUP || Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD) {
      if (A.openElements.hasTableBodyContextInTableScope()) {
        A.openElements.clearBackToTableBodyContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_MODE";
        A._processToken(B);
      }
    } else {
      vH0(A, B);
    }
  }
  function iR6(A, B) {
    let Q = B.tagName;
    if (Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD) {
      if (A.openElements.hasInTableScope(Q)) {
        A.openElements.clearBackToTableBodyContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_MODE";
      }
    } else if (Q === e.TABLE) {
      if (A.openElements.hasTableBodyContextInTableScope()) {
        A.openElements.clearBackToTableBodyContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_MODE";
        A._processToken(B);
      }
    } else if (Q !== e.BODY && Q !== e.CAPTION && Q !== e.COL && Q !== e.COLGROUP || Q !== e.HTML && Q !== e.TD && Q !== e.TH && Q !== e.TR) {
      bH0(A, B);
    }
  }
  function nR6(A, B) {
    let Q = B.tagName;
    if (Q === e.TH || Q === e.TD) {
      A.openElements.clearBackToTableRowContext();
      A._insertElement(B, hB.HTML);
      A.insertionMode = "IN_CELL_MODE";
      A.activeFormattingElements.insertMarker();
    } else if (Q === e.CAPTION || Q === e.COL || Q === e.COLGROUP || Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD || Q === e.TR) {
      if (A.openElements.hasInTableScope(e.TR)) {
        A.openElements.clearBackToTableRowContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_BODY_MODE";
        A._processToken(B);
      }
    } else {
      vH0(A, B);
    }
  }
  function aR6(A, B) {
    let Q = B.tagName;
    if (Q === e.TR) {
      if (A.openElements.hasInTableScope(e.TR)) {
        A.openElements.clearBackToTableRowContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_BODY_MODE";
      }
    } else if (Q === e.TABLE) {
      if (A.openElements.hasInTableScope(e.TR)) {
        A.openElements.clearBackToTableRowContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_BODY_MODE";
        A._processToken(B);
      }
    } else if (Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD) {
      if (A.openElements.hasInTableScope(Q) || A.openElements.hasInTableScope(e.TR)) {
        A.openElements.clearBackToTableRowContext();
        A.openElements.pop();
        A.insertionMode = "IN_TABLE_BODY_MODE";
        A._processToken(B);
      }
    } else if (Q !== e.BODY && Q !== e.CAPTION && Q !== e.COL && Q !== e.COLGROUP || Q !== e.HTML && Q !== e.TD && Q !== e.TH) {
      bH0(A, B);
    }
  }
  function sR6(A, B) {
    let Q = B.tagName;
    if (Q === e.CAPTION || Q === e.COL || Q === e.COLGROUP || Q === e.TBODY || Q === e.TD || Q === e.TFOOT || Q === e.TH || Q === e.THEAD || Q === e.TR) {
      if (A.openElements.hasInTableScope(e.TD) || A.openElements.hasInTableScope(e.TH)) {
        A._closeTableCell();
        A._processToken(B);
      }
    } else {
      QH(A, B);
    }
  }
  function rR6(A, B) {
    let Q = B.tagName;
    if (Q === e.TD || Q === e.TH) {
      if (A.openElements.hasInTableScope(Q)) {
        A.openElements.generateImpliedEndTags();
        A.openElements.popUntilTagNamePopped(Q);
        A.activeFormattingElements.clearToLastMarker();
        A.insertionMode = "IN_ROW_MODE";
      }
    } else if (Q === e.TABLE || Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD || Q === e.TR) {
      if (A.openElements.hasInTableScope(Q)) {
        A._closeTableCell();
        A._processToken(B);
      }
    } else if (Q !== e.BODY && Q !== e.CAPTION && Q !== e.COL && Q !== e.COLGROUP && Q !== e.HTML) {
      xH0(A, B);
    }
  }
  function Ye2(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.OPTION) {
      if (A.openElements.currentTagName === e.OPTION) {
        A.openElements.pop();
      }
      A._insertElement(B, hB.HTML);
    } else if (Q === e.OPTGROUP) {
      if (A.openElements.currentTagName === e.OPTION) {
        A.openElements.pop();
      }
      if (A.openElements.currentTagName === e.OPTGROUP) {
        A.openElements.pop();
      }
      A._insertElement(B, hB.HTML);
    } else if (Q === e.INPUT || Q === e.KEYGEN || Q === e.TEXTAREA || Q === e.SELECT) {
      if (A.openElements.hasInSelectScope(e.SELECT)) {
        A.openElements.popUntilTagNamePopped(e.SELECT);
        A._resetInsertionMode();
        if (Q !== e.SELECT) {
          A._processToken(B);
        }
      }
    } else if (Q === e.SCRIPT || Q === e.TEMPLATE) {
      dW(A, B);
    }
  }
  function Ie2(A, B) {
    let Q = B.tagName;
    if (Q === e.OPTGROUP) {
      let Z = A.openElements.items[A.openElements.stackTop - 1];
      let G = Z && A.treeAdapter.getTagName(Z);
      if (A.openElements.currentTagName === e.OPTION && G === e.OPTGROUP) {
        A.openElements.pop();
      }
      if (A.openElements.currentTagName === e.OPTGROUP) {
        A.openElements.pop();
      }
    } else if (Q === e.OPTION) {
      if (A.openElements.currentTagName === e.OPTION) {
        A.openElements.pop();
      }
    } else if (Q === e.SELECT && A.openElements.hasInSelectScope(e.SELECT)) {
      A.openElements.popUntilTagNamePopped(e.SELECT);
      A._resetInsertionMode();
    } else if (Q === e.TEMPLATE) {
      ou(A, B);
    }
  }
  function oR6(A, B) {
    let Q = B.tagName;
    if (Q === e.CAPTION || Q === e.TABLE || Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD || Q === e.TR || Q === e.TD || Q === e.TH) {
      A.openElements.popUntilTagNamePopped(e.SELECT);
      A._resetInsertionMode();
      A._processToken(B);
    } else {
      Ye2(A, B);
    }
  }
  function tR6(A, B) {
    let Q = B.tagName;
    if (Q === e.CAPTION || Q === e.TABLE || Q === e.TBODY || Q === e.TFOOT || Q === e.THEAD || Q === e.TR || Q === e.TD || Q === e.TH) {
      if (A.openElements.hasInTableScope(Q)) {
        A.openElements.popUntilTagNamePopped(e.SELECT);
        A._resetInsertionMode();
        A._processToken(B);
      }
    } else {
      Ie2(A, B);
    }
  }
  function eR6(A, B) {
    let Q = B.tagName;
    if (Q === e.BASE || Q === e.BASEFONT || Q === e.BGSOUND || Q === e.LINK || Q === e.META || Q === e.NOFRAMES || Q === e.SCRIPT || Q === e.STYLE || Q === e.TEMPLATE || Q === e.TITLE) {
      dW(A, B);
    } else {
      let Z = bO6[Q] || "IN_BODY_MODE";
      A._popTmplInsertionMode();
      A._pushTmplInsertionMode(Z);
      A.insertionMode = Z;
      A._processToken(B);
    }
  }
  function AT6(A, B) {
    if (B.tagName === e.TEMPLATE) {
      ou(A, B);
    }
  }
  function We2(A, B) {
    if (A.openElements.tmplCount > 0) {
      A.openElements.popUntilTagNamePopped(e.TEMPLATE);
      A.activeFormattingElements.clearToLastMarker();
      A._popTmplInsertionMode();
      A._resetInsertionMode();
      A._processToken(B);
    } else {
      A.stopped = true;
    }
  }
  function BT6(A, B) {
    if (B.tagName === e.HTML) {
      QH(A, B);
    } else {
      Zy1(A, B);
    }
  }
  function QT6(A, B) {
    if (B.tagName === e.HTML) {
      if (!A.fragmentContext) {
        A.insertionMode = "AFTER_AFTER_BODY_MODE";
      }
    } else {
      Zy1(A, B);
    }
  }
  function Zy1(A, B) {
    A.insertionMode = "IN_BODY_MODE";
    A._processToken(B);
  }
  function ZT6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.FRAMESET) {
      A._insertElement(B, hB.HTML);
    } else if (Q === e.FRAME) {
      A._appendElement(B, hB.HTML);
      B.ackSelfClosing = true;
    } else if (Q === e.NOFRAMES) {
      dW(A, B);
    }
  }
  function GT6(A, B) {
    if (B.tagName === e.FRAMESET && !A.openElements.isRootHtmlElementCurrent()) {
      A.openElements.pop();
      if (!A.fragmentContext && A.openElements.currentTagName !== e.FRAMESET) {
        A.insertionMode = "AFTER_FRAMESET_MODE";
      }
    }
  }
  function YT6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.NOFRAMES) {
      dW(A, B);
    }
  }
  function IT6(A, B) {
    if (B.tagName === e.HTML) {
      A.insertionMode = "AFTER_AFTER_FRAMESET_MODE";
    }
  }
  function WT6(A, B) {
    if (B.tagName === e.HTML) {
      QH(A, B);
    } else {
      By1(A, B);
    }
  }
  function By1(A, B) {
    A.insertionMode = "IN_BODY_MODE";
    A._processToken(B);
  }
  function JT6(A, B) {
    let Q = B.tagName;
    if (Q === e.HTML) {
      QH(A, B);
    } else if (Q === e.NOFRAMES) {
      dW(A, B);
    }
  }
  function XT6(A, B) {
    B.chars = _O6.REPLACEMENT_CHARACTER;
    A._insertCharacters(B);
  }
  function FT6(A, B) {
    A._insertCharacters(B);
    A.framesetOk = false;
  }
  function VT6(A, B) {
    if (CM.causesExit(B) && !A.fragmentContext) {
      while (A.treeAdapter.getNamespaceURI(A.openElements.current) !== hB.HTML && !A._isIntegrationPoint(A.openElements.current)) {
        A.openElements.pop();
      }
      A._processToken(B);
    } else {
      let Q = A._getAdjustedCurrentElement();
      let Z = A.treeAdapter.getNamespaceURI(Q);
      if (Z === hB.MATHML) {
        CM.adjustTokenMathMLAttrs(B);
      } else if (Z === hB.SVG) {
        CM.adjustTokenSVGTagName(B);
        CM.adjustTokenSVGAttrs(B);
      }
      CM.adjustTokenXMLAttrs(B);
      if (B.selfClosing) {
        A._appendElement(B, Z);
      } else {
        A._insertElement(B, Z);
      }
      B.ackSelfClosing = true;
    }
  }
  function KT6(A, B) {
    for (let Q = A.openElements.stackTop; Q > 0; Q--) {
      let Z = A.openElements.items[Q];
      if (A.treeAdapter.getNamespaceURI(Z) === hB.HTML) {
        A._processToken(B);
        break;
      }
      if (A.treeAdapter.getTagName(Z).toLowerCase() === B.tagName) {
        A.openElements.popUntilElementPopped(Z);
        break;
      }
    }
  }
}