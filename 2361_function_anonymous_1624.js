(Pe8, Ft2) => {
  class Ow {
    constructor(A) {
      this.length = 0;
      this.entries = [];
      this.treeAdapter = A;
      this.bookmark = null;
    }
    _getNoahArkConditionCandidates(A) {
      let B = [];
      if (this.length >= 3) {
        let Q = this.treeAdapter.getAttrList(A).length;
        let Z = this.treeAdapter.getTagName(A);
        let G = this.treeAdapter.getNamespaceURI(A);
        for (let Y = this.length - 1; Y >= 0; Y--) {
          let I = this.entries[Y];
          if (I.type === Ow.MARKER_ENTRY) {
            break;
          }
          let W = I.element;
          let J = this.treeAdapter.getAttrList(W);
          if (this.treeAdapter.getTagName(W) === Z && this.treeAdapter.getNamespaceURI(W) === G && J.length === Q) {
            B.push({
              idx: Y,
              attrs: J
            });
          }
        }
      }
      if (B.length < 3) {
        return [];
      } else {
        return B;
      }
    }
    _ensureNoahArkCondition(A) {
      let B = this._getNoahArkConditionCandidates(A);
      let Q = B.length;
      if (Q) {
        let Z = this.treeAdapter.getAttrList(A);
        let G = Z.length;
        let Y = Object.create(null);
        for (let I = 0; I < G; I++) {
          let W = Z[I];
          Y[W.name] = W.value;
        }
        for (let I = 0; I < G; I++) {
          for (let W = 0; W < Q; W++) {
            let J = B[W].attrs[I];
            if (Y[J.name] !== J.value) {
              B.splice(W, 1);
              Q--;
            }
            if (B.length < 3) {
              return;
            }
          }
        }
        for (let I = Q - 1; I >= 2; I--) {
          this.entries.splice(B[I].idx, 1);
          this.length--;
        }
      }
    }
    insertMarker() {
      this.entries.push({
        type: Ow.MARKER_ENTRY
      });
      this.length++;
    }
    pushElement(A, B) {
      this._ensureNoahArkCondition(A);
      this.entries.push({
        type: Ow.ELEMENT_ENTRY,
        element: A,
        token: B
      });
      this.length++;
    }
    insertElementAfterBookmark(A, B) {
      let Q = this.length - 1;
      for (; Q >= 0; Q--) {
        if (this.entries[Q] === this.bookmark) {
          break;
        }
      }
      this.entries.splice(Q + 1, 0, {
        type: Ow.ELEMENT_ENTRY,
        element: A,
        token: B
      });
      this.length++;
    }
    removeEntry(A) {
      for (let B = this.length - 1; B >= 0; B--) {
        if (this.entries[B] === A) {
          this.entries.splice(B, 1);
          this.length--;
          break;
        }
      }
    }
    clearToLastMarker() {
      while (this.length) {
        let A = this.entries.pop();
        this.length--;
        if (A.type === Ow.MARKER_ENTRY) {
          break;
        }
      }
    }
    getElementEntryInScopeWithTagName(A) {
      for (let B = this.length - 1; B >= 0; B--) {
        let Q = this.entries[B];
        if (Q.type === Ow.MARKER_ENTRY) {
          return null;
        }
        if (this.treeAdapter.getTagName(Q.element) === A) {
          return Q;
        }
      }
      return null;
    }
    getElementEntry(A) {
      for (let B = this.length - 1; B >= 0; B--) {
        let Q = this.entries[B];
        if (Q.type === Ow.ELEMENT_ENTRY && Q.element === A) {
          return Q;
        }
      }
      return null;
    }
  }
  Ow.MARKER_ENTRY = "MARKER_ENTRY";
  Ow.ELEMENT_ENTRY = "ELEMENT_ENTRY";
  Ft2.exports = Ow;
}