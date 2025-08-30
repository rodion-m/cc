(jb7, SbB) => {
  SbB.exports = PbB;
  var m01 = vG();
  function PbB(A) {
    this.element = A;
  }
  Object.defineProperties(PbB.prototype, {
    length: {
      get: m01.shouldOverride
    },
    item: {
      value: m01.shouldOverride
    },
    getNamedItem: {
      value: function A(B) {
        return this.element.getAttributeNode(B);
      }
    },
    getNamedItemNS: {
      value: function A(B, Q) {
        return this.element.getAttributeNodeNS(B, Q);
      }
    },
    setNamedItem: {
      value: m01.nyi
    },
    setNamedItemNS: {
      value: m01.nyi
    },
    removeNamedItem: {
      value: function A(B) {
        var Q = this.element.getAttributeNode(B);
        if (Q) {
          this.element.removeAttribute(B);
          return Q;
        }
        m01.NotFoundError();
      }
    },
    removeNamedItemNS: {
      value: function A(B, Q) {
        var Z = this.element.getAttributeNodeNS(B, Q);
        if (Z) {
          this.element.removeAttributeNS(B, Q);
          return Z;
        }
        m01.NotFoundError();
      }
    }
  });
}