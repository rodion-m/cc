function d1Q(A, B) {
  return function (Q) {
    if (Q == null) {
      return false;
    }
    return Q[A] === B && (B !== undefined || A in Object(Q));
  };
}