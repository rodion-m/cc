(Sb7, TbB) => {
  var RbB = CX();
  var i$5 = {
    nextElementSibling: {
      get: function () {
        if (this.parentNode) {
          for (var A = this.nextSibling; A !== null; A = A.nextSibling) {
            if (A.nodeType === RbB.ELEMENT_NODE) {
              return A;
            }
          }
        }
        return null;
      }
    },
    previousElementSibling: {
      get: function () {
        if (this.parentNode) {
          for (var A = this.previousSibling; A !== null; A = A.previousSibling) {
            if (A.nodeType === RbB.ELEMENT_NODE) {
              return A;
            }
          }
        }
        return null;
      }
    }
  };
  TbB.exports = i$5;
}