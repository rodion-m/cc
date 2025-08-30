(db7, zfB) => {
  zfB.exports = HfB;
  var VR0 = kI1();
  var KR0 = JR0();
  var KfB = vG();
  function Dw5(A, B, Q) {
    if (Q) {
      return KR0.next(A, B);
    } else {
      if (A === B) {
        return null;
      }
      return KR0.previous(A, null);
    }
  }
  function FfB(A, B) {
    for (; B; B = B.parentNode) {
      if (A === B) {
        return true;
      }
    }
    return false;
  }
  function VfB(A, B) {
    var Q;
    var Z;
    Q = A._referenceNode;
    Z = A._pointerBeforeReferenceNode;
    while (true) {
      if (Z === B) {
        Z = !Z;
      } else {
        Q = Dw5(Q, A._root, B);
        if (Q === null) {
          return null;
        }
      }
      var G = A._internalFilter(Q);
      if (G === VR0.FILTER_ACCEPT) {
        break;
      }
    }
    A._referenceNode = Q;
    A._pointerBeforeReferenceNode = Z;
    return Q;
  }
  function HfB(A, B, Q) {
    if (!A || !A.nodeType) {
      KfB.NotSupportedError();
    }
    this._root = A;
    this._referenceNode = A;
    this._pointerBeforeReferenceNode = true;
    this._whatToShow = Number(B) || 0;
    this._filter = Q || null;
    this._active = false;
    A.doc._attachNodeIterator(this);
  }
  Object.defineProperties(HfB.prototype, {
    root: {
      get: function A() {
        return this._root;
      }
    },
    referenceNode: {
      get: function A() {
        return this._referenceNode;
      }
    },
    pointerBeforeReferenceNode: {
      get: function A() {
        return this._pointerBeforeReferenceNode;
      }
    },
    whatToShow: {
      get: function A() {
        return this._whatToShow;
      }
    },
    filter: {
      get: function A() {
        return this._filter;
      }
    },
    _internalFilter: {
      value: function A(B) {
        var Q;
        var Z;
        if (this._active) {
          KfB.InvalidStateError();
        }
        if (!(1 << B.nodeType - 1 & this._whatToShow)) {
          return VR0.FILTER_SKIP;
        }
        Z = this._filter;
        if (Z === null) {
          Q = VR0.FILTER_ACCEPT;
        } else {
          this._active = true;
          try {
            if (typeof Z === "function") {
              Q = Z(B);
            } else {
              Q = Z.acceptNode(B);
            }
          } finally {
            this._active = false;
          }
        }
        return +Q;
      }
    },
    _preremove: {
      value: function A(B) {
        if (FfB(B, this._root)) {
          return;
        }
        if (!FfB(B, this._referenceNode)) {
          return;
        }
        if (this._pointerBeforeReferenceNode) {
          var Q = B;
          while (Q.lastChild) {
            Q = Q.lastChild;
          }
          Q = KR0.next(Q, this.root);
          if (Q) {
            this._referenceNode = Q;
            return;
          }
          this._pointerBeforeReferenceNode = false;
        }
        if (B.previousSibling === null) {
          this._referenceNode = B.parentNode;
        } else {
          this._referenceNode = B.previousSibling;
          var Z;
          for (Z = this._referenceNode.lastChild; Z; Z = this._referenceNode.lastChild) {
            this._referenceNode = Z;
          }
        }
      }
    },
    nextNode: {
      value: function A() {
        return VfB(this, true);
      }
    },
    previousNode: {
      value: function A() {
        return VfB(this, false);
      }
    },
    detach: {
      value: function A() {}
    },
    toString: {
      value: function A() {
        return "[object NodeIterator]";
      }
    }
  });
}