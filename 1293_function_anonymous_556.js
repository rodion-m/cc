V6A => {
  Object.defineProperty(V6A, "__esModule", {
    value: true
  });
  V6A.partition = undefined;
  var O19 = Un1();
  var F6A = NR();
  function R19(A, B) {
    return function (Q) {
      return [F6A.filter(A, B)(Q), F6A.filter(O19.not(A, B))(Q)];
    };
  }
  V6A.partition = R19;
}