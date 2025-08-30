(Pb7, ObB) => {
  var c$5 = CX();
  var l$5 = LO0();
  function dO0(A, B) {
    var Q = A.createDocumentFragment();
    for (var Z = 0; Z < B.length; Z++) {
      var G = B[Z];
      var Y = G instanceof c$5;
      Q.appendChild(Y ? G : A.createTextNode(String(G)));
    }
    return Q;
  }
  var p$5 = {
    after: {
      value: function A() {
        var B = Array.prototype.slice.call(arguments);
        var Q = this.parentNode;
        var Z = this.nextSibling;
        if (Q === null) {
          return;
        }
        while (Z && B.some(function (Y) {
          return Y === Z;
        })) {
          Z = Z.nextSibling;
        }
        var G = dO0(this.doc, B);
        Q.insertBefore(G, Z);
      }
    },
    before: {
      value: function A() {
        var B = Array.prototype.slice.call(arguments);
        var Q = this.parentNode;
        var Z = this.previousSibling;
        if (Q === null) {
          return;
        }
        while (Z && B.some(function (I) {
          return I === Z;
        })) {
          Z = Z.previousSibling;
        }
        var G = dO0(this.doc, B);
        var Y = Z ? Z.nextSibling : Q.firstChild;
        Q.insertBefore(G, Y);
      }
    },
    remove: {
      value: function A() {
        if (this.parentNode === null) {
          return;
        }
        if (this.doc) {
          this.doc._preremoveNodeIterators(this);
          if (this.rooted) {
            this.doc.mutateRemove(this);
          }
        }
        this._remove();
        this.parentNode = null;
      }
    },
    _remove: {
      value: function A() {
        var B = this.parentNode;
        if (B === null) {
          return;
        }
        if (B._childNodes) {
          B._childNodes.splice(this.index, 1);
        } else if (B._firstChild === this) {
          if (this._nextSibling === this) {
            B._firstChild = null;
          } else {
            B._firstChild = this._nextSibling;
          }
        }
        l$5.remove(this);
        B.modify();
      }
    },
    replaceWith: {
      value: function A() {
        var B = Array.prototype.slice.call(arguments);
        var Q = this.parentNode;
        var Z = this.nextSibling;
        if (Q === null) {
          return;
        }
        while (Z && B.some(function (Y) {
          return Y === Z;
        })) {
          Z = Z.nextSibling;
        }
        var G = dO0(this.doc, B);
        if (this.parentNode === Q) {
          Q.replaceChild(G, this);
        } else {
          Q.insertBefore(G, Z);
        }
      }
    }
  };
  ObB.exports = p$5;
}