function WS(A) {
  let B = _PB() - MF5;
  let Q = Id() ? B : _PB();
  let Z = Math.max(0, Math.round((Q - A) / Q * 100));
  let G = Q - OF5;
  let Y = Q - RF5;
  let I = A >= G;
  let W = A >= Y;
  let J = Id() && A >= B;
  return {
    percentLeft: Z,
    isAboveWarningThreshold: I,
    isAboveErrorThreshold: W,
    isAboveAutoCompactThreshold: J
  };
}