function ztB(A) {
  return function (B) {
    B = gc(B);
    var Q = PJ1(B) ? Dj0(B) : undefined;
    var Z = Q ? Q[0] : B.charAt(0);
    var G = Q ? Ij0(Q, 1).join("") : B.slice(1);
    return Z[A]() + G;
  };
}