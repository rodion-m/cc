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