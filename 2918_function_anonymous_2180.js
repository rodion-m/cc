($b7, AbB) => {
  AbB.exports = TZ;
  var evB = NO0();
  var Ah1 = LO0();
  var svB = MO0();
  var O8 = vG();
  function TZ() {
    evB.call(this);
    this.parentNode = null;
    this._nextSibling = this._previousSibling = this;
    this._index = undefined;
  }
  var OH = TZ.ELEMENT_NODE = 1;
  var OO0 = TZ.ATTRIBUTE_NODE = 2;
  var Bh1 = TZ.TEXT_NODE = 3;
  var H$5 = TZ.CDATA_SECTION_NODE = 4;
  var z$5 = TZ.ENTITY_REFERENCE_NODE = 5;
  var RO0 = TZ.ENTITY_NODE = 6;
  var rvB = TZ.PROCESSING_INSTRUCTION_NODE = 7;
  var ovB = TZ.COMMENT_NODE = 8;
  var qI1 = TZ.DOCUMENT_NODE = 9;
  var NE = TZ.DOCUMENT_TYPE_NODE = 10;
  var cv = TZ.DOCUMENT_FRAGMENT_NODE = 11;
  var TO0 = TZ.NOTATION_NODE = 12;
  var PO0 = TZ.DOCUMENT_POSITION_DISCONNECTED = 1;
  var SO0 = TZ.DOCUMENT_POSITION_PRECEDING = 2;
  var jO0 = TZ.DOCUMENT_POSITION_FOLLOWING = 4;
  var tvB = TZ.DOCUMENT_POSITION_CONTAINS = 8;
  var yO0 = TZ.DOCUMENT_POSITION_CONTAINED_BY = 16;
  var kO0 = TZ.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC = 32;
  TZ.prototype = Object.create(evB.prototype, {
    baseURI: {
      get: O8.nyi
    },
    parentElement: {
      get: function () {
        if (this.parentNode && this.parentNode.nodeType === OH) {
          return this.parentNode;
        } else {
          return null;
        }
      }
    },
    hasChildNodes: {
      value: O8.shouldOverride
    },
    firstChild: {
      get: O8.shouldOverride
    },
    lastChild: {
      get: O8.shouldOverride
    },
    isConnected: {
      get: function () {
        let A = this;
        while (A != null) {
          if (A.nodeType === TZ.DOCUMENT_NODE) {
            return true;
          }
          A = A.parentNode;
          if (A != null && A.nodeType === TZ.DOCUMENT_FRAGMENT_NODE) {
            A = A.host;
          }
        }
        return false;
      }
    },
    previousSibling: {
      get: function () {
        var A = this.parentNode;
        if (!A) {
          return null;
        }
        if (this === A.firstChild) {
          return null;
        }
        return this._previousSibling;
      }
    },
    nextSibling: {
      get: function () {
        var A = this.parentNode;
        var B = this._nextSibling;
        if (!A) {
          return null;
        }
        if (B === A.firstChild) {
          return null;
        }
        return B;
      }
    },
    textContent: {
      get: function () {
        return null;
      },
      set: function (A) {}
    },
    innerText: {
      get: function () {
        return null;
      },
      set: function (A) {}
    },
    _countChildrenOfType: {
      value: function (A) {
        var B = 0;
        for (var Q = this.firstChild; Q !== null; Q = Q.nextSibling) {
          if (Q.nodeType === A) {
            B++;
          }
        }
        return B;
      }
    },
    _ensureInsertValid: {
      value: function A(B, Q, Z) {
        var G = this;
        var Y;
        var I;
        if (!B.nodeType) {
          throw new TypeError("not a node");
        }
        switch (G.nodeType) {
          case qI1:
          case cv:
          case OH:
            break;
          default:
            O8.HierarchyRequestError();
        }
        if (B.isAncestor(G)) {
          O8.HierarchyRequestError();
        }
        if (Q !== null || !Z) {
          if (Q.parentNode !== G) {
            O8.NotFoundError();
          }
        }
        switch (B.nodeType) {
          case cv:
          case NE:
          case OH:
          case Bh1:
          case rvB:
          case ovB:
            break;
          default:
            O8.HierarchyRequestError();
        }
        if (G.nodeType === qI1) {
          switch (B.nodeType) {
            case Bh1:
              O8.HierarchyRequestError();
              break;
            case cv:
              if (B._countChildrenOfType(Bh1) > 0) {
                O8.HierarchyRequestError();
              }
              switch (B._countChildrenOfType(OH)) {
                case 0:
                  break;
                case 1:
                  if (Q !== null) {
                    if (Z && Q.nodeType === NE) {
                      O8.HierarchyRequestError();
                    }
                    for (I = Q.nextSibling; I !== null; I = I.nextSibling) {
                      if (I.nodeType === NE) {
                        O8.HierarchyRequestError();
                      }
                    }
                  }
                  Y = G._countChildrenOfType(OH);
                  if (Z) {
                    if (Y > 0) {
                      O8.HierarchyRequestError();
                    }
                  } else if (Y > 1 || Y === 1 && Q.nodeType !== OH) {
                    O8.HierarchyRequestError();
                  }
                  break;
                default:
                  O8.HierarchyRequestError();
              }
              break;
            case OH:
              if (Q !== null) {
                if (Z && Q.nodeType === NE) {
                  O8.HierarchyRequestError();
                }
                for (I = Q.nextSibling; I !== null; I = I.nextSibling) {
                  if (I.nodeType === NE) {
                    O8.HierarchyRequestError();
                  }
                }
              }
              Y = G._countChildrenOfType(OH);
              if (Z) {
                if (Y > 0) {
                  O8.HierarchyRequestError();
                }
              } else if (Y > 1 || Y === 1 && Q.nodeType !== OH) {
                O8.HierarchyRequestError();
              }
              break;
            case NE:
              if (Q === null) {
                if (G._countChildrenOfType(OH)) {
                  O8.HierarchyRequestError();
                }
              } else {
                for (I = G.firstChild; I !== null; I = I.nextSibling) {
                  if (I === Q) {
                    break;
                  }
                  if (I.nodeType === OH) {
                    O8.HierarchyRequestError();
                  }
                }
              }
              Y = G._countChildrenOfType(NE);
              if (Z) {
                if (Y > 0) {
                  O8.HierarchyRequestError();
                }
              } else if (Y > 1 || Y === 1 && Q.nodeType !== NE) {
                O8.HierarchyRequestError();
              }
              break;
          }
        } else if (B.nodeType === NE) {
          O8.HierarchyRequestError();
        }
      }
    },
    insertBefore: {
      value: function A(B, Q) {
        var Z = this;
        Z._ensureInsertValid(B, Q, true);
        var G = Q;
        if (G === B) {
          G = B.nextSibling;
        }
        Z.doc.adoptNode(B);
        B._insertOrReplace(Z, G, false);
        return B;
      }
    },
    appendChild: {
      value: function (A) {
        return this.insertBefore(A, null);
      }
    },
    _appendChild: {
      value: function (A) {
        A._insertOrReplace(this, null, false);
      }
    },
    removeChild: {
      value: function A(B) {
        var Q = this;
        if (!B.nodeType) {
          throw new TypeError("not a node");
        }
        if (B.parentNode !== Q) {
          O8.NotFoundError();
        }
        B.remove();
        return B;
      }
    },
    replaceChild: {
      value: function A(B, Q) {
        var Z = this;
        Z._ensureInsertValid(B, Q, false);
        if (B.doc !== Z.doc) {
          Z.doc.adoptNode(B);
        }
        B._insertOrReplace(Z, Q, true);
        return Q;
      }
    },
    contains: {
      value: function A(B) {
        if (B === null) {
          return false;
        }
        if (this === B) {
          return true;
        }
        return (this.compareDocumentPosition(B) & yO0) !== 0;
      }
    },
    compareDocumentPosition: {
      value: function A(B) {
        if (this === B) {
          return 0;
        }
        if (this.doc !== B.doc || this.rooted !== B.rooted) {
          return PO0 + kO0;
        }
        var Q = [];
        var Z = [];
        for (var G = this; G !== null; G = G.parentNode) {
          Q.push(G);
        }
        for (G = B; G !== null; G = G.parentNode) {
          Z.push(G);
        }
        Q.reverse();
        Z.reverse();
        if (Q[0] !== Z[0]) {
          return PO0 + kO0;
        }
        G = Math.min(Q.length, Z.length);
        for (var Y = 1; Y < G; Y++) {
          if (Q[Y] !== Z[Y]) {
            if (Q[Y].index < Z[Y].index) {
              return jO0;
            } else {
              return SO0;
            }
          }
        }
        if (Q.length < Z.length) {
          return jO0 + yO0;
        } else {
          return SO0 + tvB;
        }
      }
    },
    isSameNode: {
      value: function A(B) {
        return this === B;
      }
    },
    isEqualNode: {
      value: function A(B) {
        if (!B) {
          return false;
        }
        if (B.nodeType !== this.nodeType) {
          return false;
        }
        if (!this.isEqual(B)) {
          return false;
        }
        for (var Q = this.firstChild, Z = B.firstChild; Q && Z; Q = Q.nextSibling, Z = Z.nextSibling) {
          if (!Q.isEqualNode(Z)) {
            return false;
          }
        }
        return Q === null && Z === null;
      }
    },
    cloneNode: {
      value: function (A) {
        var B = this.clone();
        if (A) {
          for (var Q = this.firstChild; Q !== null; Q = Q.nextSibling) {
            B._appendChild(Q.cloneNode(true));
          }
        }
        return B;
      }
    },
    lookupPrefix: {
      value: function A(B) {
        var Q;
        if (B === "" || B === null || B === undefined) {
          return null;
        }
        switch (this.nodeType) {
          case OH:
            return this._lookupNamespacePrefix(B, this);
          case qI1:
            Q = this.documentElement;
            if (Q) {
              return Q.lookupPrefix(B);
            } else {
              return null;
            }
          case RO0:
          case TO0:
          case cv:
          case NE:
            return null;
          case OO0:
            Q = this.ownerElement;
            if (Q) {
              return Q.lookupPrefix(B);
            } else {
              return null;
            }
          default:
            Q = this.parentElement;
            if (Q) {
              return Q.lookupPrefix(B);
            } else {
              return null;
            }
        }
      }
    },
    lookupNamespaceURI: {
      value: function A(B) {
        if (B === "" || B === undefined) {
          B = null;
        }
        var Q;
        switch (this.nodeType) {
          case OH:
            return O8.shouldOverride();
          case qI1:
            Q = this.documentElement;
            if (Q) {
              return Q.lookupNamespaceURI(B);
            } else {
              return null;
            }
          case RO0:
          case TO0:
          case NE:
          case cv:
            return null;
          case OO0:
            Q = this.ownerElement;
            if (Q) {
              return Q.lookupNamespaceURI(B);
            } else {
              return null;
            }
          default:
            Q = this.parentElement;
            if (Q) {
              return Q.lookupNamespaceURI(B);
            } else {
              return null;
            }
        }
      }
    },
    isDefaultNamespace: {
      value: function A(B) {
        if (B === "" || B === undefined) {
          B = null;
        }
        var Q = this.lookupNamespaceURI(null);
        return Q === B;
      }
    },
    index: {
      get: function () {
        var A = this.parentNode;
        if (this === A.firstChild) {
          return 0;
        }
        var B = A.childNodes;
        if (this._index === undefined || B[this._index] !== this) {
          for (var Q = 0; Q < B.length; Q++) {
            B[Q]._index = Q;
          }
          O8.assert(B[this._index] === this);
        }
        return this._index;
      }
    },
    isAncestor: {
      value: function (A) {
        if (this.doc !== A.doc) {
          return false;
        }
        if (this.rooted !== A.rooted) {
          return false;
        }
        for (var B = A; B; B = B.parentNode) {
          if (B === this) {
            return true;
          }
        }
        return false;
      }
    },
    ensureSameDoc: {
      value: function (A) {
        if (A.ownerDocument === null) {
          A.ownerDocument = this.doc;
        } else if (A.ownerDocument !== this.doc) {
          O8.WrongDocumentError();
        }
      }
    },
    removeChildren: {
      value: O8.shouldOverride
    },
    _insertOrReplace: {
      value: function A(B, Q, Z) {
        var G = this;
        var Y;
        var I;
        if (G.nodeType === cv && G.rooted) {
          O8.HierarchyRequestError();
        }
        if (B._childNodes) {
          Y = Q === null ? B._childNodes.length : Q.index;
          if (G.parentNode === B) {
            var W = G.index;
            if (W < Y) {
              Y--;
            }
          }
        }
        if (Z) {
          if (Q.rooted) {
            Q.doc.mutateRemove(Q);
          }
          Q.parentNode = null;
        }
        var J = Q;
        if (J === null) {
          J = B.firstChild;
        }
        var X = G.rooted && B.rooted;
        if (G.nodeType === cv) {
          var F = [0, Z ? 1 : 0];
          var V;
          for (var K = G.firstChild; K !== null; K = V) {
            V = K.nextSibling;
            F.push(K);
            K.parentNode = B;
          }
          var H = F.length;
          if (Z) {
            Ah1.replace(J, H > 2 ? F[2] : null);
          } else if (H > 2 && J !== null) {
            Ah1.insertBefore(F[2], J);
          }
          if (B._childNodes) {
            F[0] = Q === null ? B._childNodes.length : Q._index;
            B._childNodes.splice.apply(B._childNodes, F);
            for (I = 2; I < H; I++) {
              F[I]._index = F[0] + (I - 2);
            }
          } else if (B._firstChild === Q) {
            if (H > 2) {
              B._firstChild = F[2];
            } else if (Z) {
              B._firstChild = null;
            }
          }
          if (G._childNodes) {
            G._childNodes.length = 0;
          } else {
            G._firstChild = null;
          }
          if (B.rooted) {
            B.modify();
            for (I = 2; I < H; I++) {
              B.doc.mutateInsert(F[I]);
            }
          }
        } else {
          if (Q === G) {
            return;
          }
          if (X) {
            G._remove();
          } else if (G.parentNode) {
            G.remove();
          }
          G.parentNode = B;
          if (Z) {
            Ah1.replace(J, G);
            if (B._childNodes) {
              G._index = Y;
              B._childNodes[Y] = G;
            } else if (B._firstChild === Q) {
              B._firstChild = G;
            }
          } else {
            if (J !== null) {
              Ah1.insertBefore(G, J);
            }
            if (B._childNodes) {
              G._index = Y;
              B._childNodes.splice(Y, 0, G);
            } else if (B._firstChild === Q) {
              B._firstChild = G;
            }
          }
          if (X) {
            B.modify();
            B.doc.mutateMove(G);
          } else if (B.rooted) {
            B.modify();
            B.doc.mutateInsert(G);
          }
        }
      }
    },
    lastModTime: {
      get: function () {
        if (!this._lastModTime) {
          this._lastModTime = this.doc.modclock;
        }
        return this._lastModTime;
      }
    },
    modify: {
      value: function () {
        if (this.doc.modclock) {
          var A = ++this.doc.modclock;
          for (var B = this; B; B = B.parentElement) {
            if (B._lastModTime) {
              B._lastModTime = A;
            }
          }
        }
      }
    },
    doc: {
      get: function () {
        return this.ownerDocument || this;
      }
    },
    rooted: {
      get: function () {
        return !!this._nid;
      }
    },
    normalize: {
      value: function () {
        var A;
        for (var B = this.firstChild; B !== null; B = A) {
          A = B.nextSibling;
          if (B.normalize) {
            B.normalize();
          }
          if (B.nodeType !== TZ.TEXT_NODE) {
            continue;
          }
          if (B.nodeValue === "") {
            this.removeChild(B);
            continue;
          }
          var Q = B.previousSibling;
          if (Q === null) {
            continue;
          } else if (Q.nodeType === TZ.TEXT_NODE) {
            Q.appendData(B.nodeValue);
            this.removeChild(B);
          }
        }
      }
    },
    serialize: {
      value: function () {
        if (this._innerHTML) {
          return this._innerHTML;
        }
        var A = "";
        for (var B = this.firstChild; B !== null; B = B.nextSibling) {
          A += svB.serializeOne(B, this);
        }
        return A;
      }
    },
    outerHTML: {
      get: function () {
        return svB.serializeOne(this, {
          nodeType: 0
        });
      },
      set: O8.nyi
    },
    ELEMENT_NODE: {
      value: OH
    },
    ATTRIBUTE_NODE: {
      value: OO0
    },
    TEXT_NODE: {
      value: Bh1
    },
    CDATA_SECTION_NODE: {
      value: H$5
    },
    ENTITY_REFERENCE_NODE: {
      value: z$5
    },
    ENTITY_NODE: {
      value: RO0
    },
    PROCESSING_INSTRUCTION_NODE: {
      value: rvB
    },
    COMMENT_NODE: {
      value: ovB
    },
    DOCUMENT_NODE: {
      value: qI1
    },
    DOCUMENT_TYPE_NODE: {
      value: NE
    },
    DOCUMENT_FRAGMENT_NODE: {
      value: cv
    },
    NOTATION_NODE: {
      value: TO0
    },
    DOCUMENT_POSITION_DISCONNECTED: {
      value: PO0
    },
    DOCUMENT_POSITION_PRECEDING: {
      value: SO0
    },
    DOCUMENT_POSITION_FOLLOWING: {
      value: jO0
    },
    DOCUMENT_POSITION_CONTAINS: {
      value: tvB
    },
    DOCUMENT_POSITION_CONTAINED_BY: {
      value: yO0
    },
    DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC: {
      value: kO0
    }
  });
}