function n1B(A, B, Q, Z) {
  if (B && Q) {
    var G = B.value.match(/^\s*/)[0];
    var Y = B.value.match(/\s*$/)[0];
    var I = Q.value.match(/^\s*/)[0];
    var W = Q.value.match(/\s*$/)[0];
    if (A) {
      var J = l1B(G, I);
      A.value = Cz0(A.value, I, J);
      B.value = EZ1(B.value, J);
      Q.value = EZ1(Q.value, J);
    }
    if (Z) {
      var X = p1B(Y, W);
      Z.value = Dz0(Z.value, W, X);
      B.value = Ly1(B.value, X);
      Q.value = Ly1(Q.value, X);
    }
  } else if (Q) {
    if (A) {
      Q.value = Q.value.replace(/^\s*/, "");
    }
    if (Z) {
      Z.value = Z.value.replace(/^\s*/, "");
    }
  } else if (A && Z) {
    var F = Z.value.match(/^\s*/)[0];
    var V = B.value.match(/^\s*/)[0];
    var K = B.value.match(/\s*$/)[0];
    var H = l1B(F, V);
    B.value = EZ1(B.value, H);
    var z = p1B(EZ1(F, H), K);
    B.value = Ly1(B.value, z);
    Z.value = Dz0(Z.value, F, z);
    A.value = Cz0(A.value, F, F.slice(0, F.length - z.length));
  } else if (Z) {
    var D = Z.value.match(/^\s*/)[0];
    var C = B.value.match(/\s*$/)[0];
    var w = i1B(C, D);
    B.value = Ly1(B.value, w);
  } else if (A) {
    var L = A.value.match(/\s*$/)[0];
    var N = B.value.match(/^\s*/)[0];
    var T = i1B(L, N);
    B.value = EZ1(B.value, T);
  }
}