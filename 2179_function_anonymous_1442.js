Lk2 => {
  Object.defineProperty(Lk2, "__esModule", {
    value: true
  });
  Lk2.toUtf8 = Lk2.fromUtf8 = undefined;
  var qk2 = Uk2();
  var Nk2 = wk2();
  var z96 = A => typeof TextEncoder === "function" ? Nk2.fromUtf8(A) : qk2.fromUtf8(A);
  Lk2.fromUtf8 = z96;
  var D96 = A => typeof TextDecoder === "function" ? Nk2.toUtf8(A) : qk2.toUtf8(A);
  Lk2.toUtf8 = D96;
}