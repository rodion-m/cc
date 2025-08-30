(bb7, obB) => {
  obB.exports = QR0;
  var Ww5 = CX();
  var Jw5 = Sd();
  var rbB = Qh1();
  var Kh1 = c01();
  var Xw5 = Wh1();
  var sbB = vG();
  function QR0(A) {
    rbB.call(this);
    this.nodeType = Ww5.DOCUMENT_FRAGMENT_NODE;
    this.ownerDocument = A;
  }
  QR0.prototype = Object.create(rbB.prototype, {
    nodeName: {
      value: "#document-fragment"
    },
    nodeValue: {
      get: function () {
        return null;
      },
      set: function () {}
    },
    textContent: Object.getOwnPropertyDescriptor(Kh1.prototype, "textContent"),
    innerText: Object.getOwnPropertyDescriptor(Kh1.prototype, "innerText"),
    querySelector: {
      value: function (A) {
        var B = this.querySelectorAll(A);
        if (B.length) {
          return B[0];
        } else {
          return null;
        }
      }
    },
    querySelectorAll: {
      value: function (A) {
        var B = Object.create(this);
        B.isHTML = true;
        B.getElementsByTagName = Kh1.prototype.getElementsByTagName;
        B.nextElement = Object.getOwnPropertyDescriptor(Kh1.prototype, "firstElementChild").get;
        var Q = Xw5(A, B);
        if (Q.item) {
          return Q;
        } else {
          return new Jw5(Q);
        }
      }
    },
    clone: {
      value: function A() {
        return new QR0(this.ownerDocument);
      }
    },
    isEqual: {
      value: function A(B) {
        return true;
      }
    },
    innerHTML: {
      get: function () {
        return this.serialize();
      },
      set: sbB.nyi
    },
    outerHTML: {
      get: function () {
        return this.serialize();
      },
      set: sbB.nyi
    }
  });
}