(Lb7, JbB) => {
  JbB.exports = WbB;
  var IbB = CX();
  var U$5 = Sd();
  function WbB() {
    IbB.call(this);
    this._firstChild = this._childNodes = null;
  }
  WbB.prototype = Object.create(IbB.prototype, {
    hasChildNodes: {
      value: function () {
        if (this._childNodes) {
          return this._childNodes.length > 0;
        }
        return this._firstChild !== null;
      }
    },
    childNodes: {
      get: function () {
        this._ensureChildNodes();
        return this._childNodes;
      }
    },
    firstChild: {
      get: function () {
        if (this._childNodes) {
          if (this._childNodes.length === 0) {
            return null;
          } else {
            return this._childNodes[0];
          }
        }
        return this._firstChild;
      }
    },
    lastChild: {
      get: function () {
        var A = this._childNodes;
        var B;
        if (A) {
          if (A.length === 0) {
            return null;
          } else {
            return A[A.length - 1];
          }
        }
        B = this._firstChild;
        if (B === null) {
          return null;
        }
        return B._previousSibling;
      }
    },
    _ensureChildNodes: {
      value: function () {
        if (this._childNodes) {
          return;
        }
        var A = this._firstChild;
        var B = A;
        var Q = this._childNodes = new U$5();
        if (A) {
          do {
            Q.push(B);
            B = B._nextSibling;
          } while (B !== A);
        }
        this._firstChild = null;
      }
    },
    removeChildren: {
      value: function A() {
        var B = this.rooted ? this.ownerDocument : null;
        var Q = this.firstChild;
        var Z;
        while (Q !== null) {
          Z = Q;
          Q = Z.nextSibling;
          if (B) {
            B.mutateRemove(Z);
          }
          Z.parentNode = null;
        }
        if (this._childNodes) {
          this._childNodes.length = 0;
        } else {
          this._firstChild = null;
        }
        this.modify();
      }
    }
  });
}