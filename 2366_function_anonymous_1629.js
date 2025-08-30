(_e8, Lt2) => {
  var RH0 = DM();
  var qt2 = ZZ1();
  var CM6 = OH0();
  var UM6 = wt2();
  var EM6 = Lx();
  var TH0 = EM6.TAG_NAMES;
  class Nt2 extends RH0 {
    constructor(A) {
      super(A);
      this.parser = A;
      this.treeAdapter = this.parser.treeAdapter;
      this.posTracker = null;
      this.lastStartTagToken = null;
      this.lastFosterParentingLocation = null;
      this.currentToken = null;
    }
    _setStartLocation(A) {
      let B = null;
      if (this.lastStartTagToken) {
        B = Object.assign({}, this.lastStartTagToken.location);
        B.startTag = this.lastStartTagToken.location;
      }
      this.treeAdapter.setNodeSourceCodeLocation(A, B);
    }
    _setEndLocation(A, B) {
      let Q = this.treeAdapter.getNodeSourceCodeLocation(A);
      if (Q) {
        if (B.location) {
          let Z = B.location;
          let G = this.treeAdapter.getTagName(A);
          if (B.type === qt2.END_TAG_TOKEN && G === B.tagName) {
            Q.endTag = Object.assign({}, Z);
            Q.endLine = Z.endLine;
            Q.endCol = Z.endCol;
            Q.endOffset = Z.endOffset;
          } else {
            Q.endLine = Z.startLine;
            Q.endCol = Z.startCol;
            Q.endOffset = Z.startOffset;
          }
        }
      }
    }
    _getOverriddenMethods(A, B) {
      return {
        _bootstrap(Q, Z) {
          B._bootstrap.call(this, Q, Z);
          A.lastStartTagToken = null;
          A.lastFosterParentingLocation = null;
          A.currentToken = null;
          let G = RH0.install(this.tokenizer, CM6);
          A.posTracker = G.posTracker;
          RH0.install(this.openElements, UM6, {
            onItemPop: function (Y) {
              A._setEndLocation(Y, A.currentToken);
            }
          });
        },
        _runParsingLoop(Q) {
          B._runParsingLoop.call(this, Q);
          for (let Z = this.openElements.stackTop; Z >= 0; Z--) {
            A._setEndLocation(this.openElements.items[Z], A.currentToken);
          }
        },
        _processTokenInForeignContent(Q) {
          A.currentToken = Q;
          B._processTokenInForeignContent.call(this, Q);
        },
        _processToken(Q) {
          A.currentToken = Q;
          B._processToken.call(this, Q);
          if (Q.type === qt2.END_TAG_TOKEN && (Q.tagName === TH0.HTML || Q.tagName === TH0.BODY && this.openElements.hasInScope(TH0.BODY))) {
            for (let G = this.openElements.stackTop; G >= 0; G--) {
              let Y = this.openElements.items[G];
              if (this.treeAdapter.getTagName(Y) === Q.tagName) {
                A._setEndLocation(Y, Q);
                break;
              }
            }
          }
        },
        _setDocumentType(Q) {
          B._setDocumentType.call(this, Q);
          let Z = this.treeAdapter.getChildNodes(this.document);
          let G = Z.length;
          for (let Y = 0; Y < G; Y++) {
            let I = Z[Y];
            if (this.treeAdapter.isDocumentTypeNode(I)) {
              this.treeAdapter.setNodeSourceCodeLocation(I, Q.location);
              break;
            }
          }
        },
        _attachElementToTree(Q) {
          A._setStartLocation(Q);
          A.lastStartTagToken = null;
          B._attachElementToTree.call(this, Q);
        },
        _appendElement(Q, Z) {
          A.lastStartTagToken = Q;
          B._appendElement.call(this, Q, Z);
        },
        _insertElement(Q, Z) {
          A.lastStartTagToken = Q;
          B._insertElement.call(this, Q, Z);
        },
        _insertTemplate(Q) {
          A.lastStartTagToken = Q;
          B._insertTemplate.call(this, Q);
          let Z = this.treeAdapter.getTemplateContent(this.openElements.current);
          this.treeAdapter.setNodeSourceCodeLocation(Z, null);
        },
        _insertFakeRootElement() {
          B._insertFakeRootElement.call(this);
          this.treeAdapter.setNodeSourceCodeLocation(this.openElements.current, null);
        },
        _appendCommentNode(Q, Z) {
          B._appendCommentNode.call(this, Q, Z);
          let G = this.treeAdapter.getChildNodes(Z);
          let Y = G[G.length - 1];
          this.treeAdapter.setNodeSourceCodeLocation(Y, Q.location);
        },
        _findFosterParentingLocation() {
          A.lastFosterParentingLocation = B._findFosterParentingLocation.call(this);
          return A.lastFosterParentingLocation;
        },
        _insertCharacters(Q) {
          B._insertCharacters.call(this, Q);
          let Z = this._shouldFosterParentOnInsertion();
          let G = Z && A.lastFosterParentingLocation.parent || this.openElements.currentTmplContent || this.openElements.current;
          let Y = this.treeAdapter.getChildNodes(G);
          let I = Z && A.lastFosterParentingLocation.beforeElement ? Y.indexOf(A.lastFosterParentingLocation.beforeElement) - 1 : Y.length - 1;
          let W = Y[I];
          let J = this.treeAdapter.getNodeSourceCodeLocation(W);
          if (J) {
            J.endLine = Q.location.endLine;
            J.endCol = Q.location.endCol;
            J.endOffset = Q.location.endOffset;
          } else {
            this.treeAdapter.setNodeSourceCodeLocation(W, Q.location);
          }
        }
      };
    }
  }
  Lt2.exports = Nt2;
}