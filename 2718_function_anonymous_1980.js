pwB => {
  var oG1 = pwB;
  var w85 = nW();
  var q85 = ["double", "float", "int32", "uint32", "sint32", "fixed32", "sfixed32", "int64", "uint64", "sint64", "fixed64", "sfixed64", "bool", "string", "bytes"];
  function tG1(A, B) {
    var Q = 0;
    var Z = {};
    B |= 0;
    while (Q < A.length) {
      Z[q85[Q + B]] = A[Q++];
    }
    return Z;
  }
  oG1.basic = tG1([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2, 2]);
  oG1.defaults = tG1([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, false, "", w85.emptyArray, null]);
  oG1.long = tG1([0, 0, 0, 1, 1], 7);
  oG1.mapKey = tG1([0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2], 2);
  oG1.packed = tG1([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0]);
}