class Wt2 {
    constructor(A, B) {
      this.stackTop = -1;
      this.items = [];
      this.current = A;
      this.currentTagName = null;
      this.currentTmplContent = null;
      this.tmplCount = 0;
      this.treeAdapter = B;
    }
    _indexOf(A) {
      let B = -1;
      for (let Q = this.stackTop; Q >= 0; Q--) {
        if (this.items[Q] === A) {
          B = Q;
          break;
        }
      }
      return B;
    }
    _isInTemplate() {
      return this.currentTagName === z2.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === D7.HTML;
    }
    _updateCurrentElement() {
      this.current = this.items[this.stackTop];
      this.currentTagName = this.current && this.treeAdapter.getTagName(this.current);
      this.currentTmplContent = this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : null;
    }
    push(A) {
      this.items[++this.stackTop] = A;
      this._updateCurrentElement();
      if (this._isInTemplate()) {
        this.tmplCount++;
      }
    }
    pop() {
      this.stackTop--;
      if (this.tmplCount > 0 && this._isInTemplate()) {
        this.tmplCount--;
      }
      this._updateCurrentElement();
    }
    replace(A, B) {
      let Q = this._indexOf(A);
      this.items[Q] = B;
      if (Q === this.stackTop) {
        this._updateCurrentElement();
      }
    }
    insertAfter(A, B) {
      let Q = this._indexOf(A) + 1;
      this.items.splice(Q, 0, B);
      if (Q === ++this.stackTop) {
        this._updateCurrentElement();
      }
    }
    popUntilTagNamePopped(A) {
      while (this.stackTop > -1) {
        let B = this.currentTagName;
        let Q = this.treeAdapter.getNamespaceURI(this.current);
        this.pop();
        if (B === A && Q === D7.HTML) {
          break;
        }
      }
    }
    popUntilElementPopped(A) {
      while (this.stackTop > -1) {
        let B = this.current;
        this.pop();
        if (B === A) {
          break;
        }
      }
    }
    popUntilNumberedHeaderPopped() {
      while (this.stackTop > -1) {
        let A = this.currentTagName;
        let B = this.treeAdapter.getNamespaceURI(this.current);
        this.pop();
        if (A === z2.H1 || A === z2.H2 || A === z2.H3 || A === z2.H4 || A === z2.H5 || A === z2.H6 && B === D7.HTML) {
          break;
        }
      }
    }
    popUntilTableCellPopped() {
      while (this.stackTop > -1) {
        let A = this.currentTagName;
        let B = this.treeAdapter.getNamespaceURI(this.current);
        this.pop();
        if (A === z2.TD || A === z2.TH && B === D7.HTML) {
          break;
        }
      }
    }
    popAllUpToHtmlElement() {
      this.stackTop = 0;
      this._updateCurrentElement();
    }
    clearBackToTableContext() {
      while (this.currentTagName !== z2.TABLE && this.currentTagName !== z2.TEMPLATE && this.currentTagName !== z2.HTML || this.treeAdapter.getNamespaceURI(this.current) !== D7.HTML) {
        this.pop();
      }
    }
    clearBackToTableBodyContext() {
      while (this.currentTagName !== z2.TBODY && this.currentTagName !== z2.TFOOT && this.currentTagName !== z2.THEAD && this.currentTagName !== z2.TEMPLATE && this.currentTagName !== z2.HTML || this.treeAdapter.getNamespaceURI(this.current) !== D7.HTML) {
        this.pop();
      }
    }
    clearBackToTableRowContext() {
      while (this.currentTagName !== z2.TR && this.currentTagName !== z2.TEMPLATE && this.currentTagName !== z2.HTML || this.treeAdapter.getNamespaceURI(this.current) !== D7.HTML) {
        this.pop();
      }
    }
    remove(A) {
      for (let B = this.stackTop; B >= 0; B--) {
        if (this.items[B] === A) {
          this.items.splice(B, 1);
          this.stackTop--;
          this._updateCurrentElement();
          break;
        }
      }
    }
    tryPeekProperlyNestedBodyElement() {
      let A = this.items[1];
      if (A && this.treeAdapter.getTagName(A) === z2.BODY) {
        return A;
      } else {
        return null;
      }
    }
    contains(A) {
      return this._indexOf(A) > -1;
    }
    getCommonAncestor(A) {
      let B = this._indexOf(A);
      if (--B >= 0) {
        return this.items[B];
      } else {
        return null;
      }
    }
    isRootHtmlElementCurrent() {
      return this.stackTop === 0 && this.currentTagName === z2.HTML;
    }
    hasInScope(A) {
      for (let B = this.stackTop; B >= 0; B--) {
        let Q = this.treeAdapter.getTagName(this.items[B]);
        let Z = this.treeAdapter.getNamespaceURI(this.items[B]);
        if (Q === A && Z === D7.HTML) {
          return true;
        }
        if (rj1(Q, Z)) {
          return false;
        }
      }
      return true;
    }
    hasNumberedHeaderInScope() {
      for (let A = this.stackTop; A >= 0; A--) {
        let B = this.treeAdapter.getTagName(this.items[A]);
        let Q = this.treeAdapter.getNamespaceURI(this.items[A]);
        if ((B === z2.H1 || B === z2.H2 || B === z2.H3 || B === z2.H4 || B === z2.H5 || B === z2.H6) && Q === D7.HTML) {
          return true;
        }
        if (rj1(B, Q)) {
          return false;
        }
      }
      return true;
    }
    hasInListItemScope(A) {
      for (let B = this.stackTop; B >= 0; B--) {
        let Q = this.treeAdapter.getTagName(this.items[B]);
        let Z = this.treeAdapter.getNamespaceURI(this.items[B]);
        if (Q === A && Z === D7.HTML) {
          return true;
        }
        if ((Q === z2.UL || Q === z2.OL) && Z === D7.HTML || rj1(Q, Z)) {
          return false;
        }
      }
      return true;
    }
    hasInButtonScope(A) {
      for (let B = this.stackTop; B >= 0; B--) {
        let Q = this.treeAdapter.getTagName(this.items[B]);
        let Z = this.treeAdapter.getNamespaceURI(this.items[B]);
        if (Q === A && Z === D7.HTML) {
          return true;
        }
        if (Q === z2.BUTTON && Z === D7.HTML || rj1(Q, Z)) {
          return false;
        }
      }
      return true;
    }
    hasInTableScope(A) {
      for (let B = this.stackTop; B >= 0; B--) {
        let Q = this.treeAdapter.getTagName(this.items[B]);
        if (this.treeAdapter.getNamespaceURI(this.items[B]) !== D7.HTML) {
          continue;
        }
        if (Q === A) {
          return true;
        }
        if (Q === z2.TABLE || Q === z2.TEMPLATE || Q === z2.HTML) {
          return false;
        }
      }
      return true;
    }
    hasTableBodyContextInTableScope() {
      for (let A = this.stackTop; A >= 0; A--) {
        let B = this.treeAdapter.getTagName(this.items[A]);
        if (this.treeAdapter.getNamespaceURI(this.items[A]) !== D7.HTML) {
          continue;
        }
        if (B === z2.TBODY || B === z2.THEAD || B === z2.TFOOT) {
          return true;
        }
        if (B === z2.TABLE || B === z2.HTML) {
          return false;
        }
      }
      return true;
    }
    hasInSelectScope(A) {
      for (let B = this.stackTop; B >= 0; B--) {
        let Q = this.treeAdapter.getTagName(this.items[B]);
        if (this.treeAdapter.getNamespaceURI(this.items[B]) !== D7.HTML) {
          continue;
        }
        if (Q === A) {
          return true;
        }
        if (Q !== z2.OPTION && Q !== z2.OPTGROUP) {
          return false;
        }
      }
      return true;
    }
    generateImpliedEndTags() {
      while (Yt2(this.currentTagName)) {
        this.pop();
      }
    }
    generateImpliedEndTagsThoroughly() {
      while (KM6(this.currentTagName)) {
        this.pop();
      }
    }
    generateImpliedEndTagsWithExclusion(A) {
      while (Yt2(this.currentTagName) && this.currentTagName !== A) {
        this.pop();
      }
    }
  }