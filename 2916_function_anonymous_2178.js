(Ub7, uvB) => {
  var wS = vG();
  var qE = uvB.exports = {
    valid: function (A) {
      wS.assert(A, "list falsy");
      wS.assert(A._previousSibling, "previous falsy");
      wS.assert(A._nextSibling, "next falsy");
      return true;
    },
    insertBefore: function (A, B) {
      wS.assert(qE.valid(A) && qE.valid(B));
      var Q = A;
      var Z = A._previousSibling;
      var G = B;
      var Y = B._previousSibling;
      Q._previousSibling = Y;
      Z._nextSibling = G;
      Y._nextSibling = Q;
      G._previousSibling = Z;
      wS.assert(qE.valid(A) && qE.valid(B));
    },
    replace: function (A, B) {
      wS.assert(qE.valid(A) && (B === null || qE.valid(B)));
      if (B !== null) {
        qE.insertBefore(B, A);
      }
      qE.remove(A);
      wS.assert(qE.valid(A) && (B === null || qE.valid(B)));
    },
    remove: function (A) {
      wS.assert(qE.valid(A));
      var B = A._previousSibling;
      if (B === A) {
        return;
      }
      var Q = A._nextSibling;
      B._nextSibling = Q;
      Q._previousSibling = B;
      A._previousSibling = A._nextSibling = A;
      wS.assert(qE.valid(A));
    }
  };
}