function B3(A, B = {}) {
  if (typeof A !== "string" || A.length === 0) {
    return 0;
  }
  let {
    ambiguousIsNarrow: Q = true,
    countAnsiEscapeCodes: Z = false
  } = B;
  if (!Z) {
    A = JF(A);
  }
  if (A.length === 0) {
    return 0;
  }
  let G = 0;
  let Y = {
    ambiguousAsWide: !Q
  };
  for (let {
    segment: I
  } of Ct4.segment(A)) {
    let W = I.codePointAt(0);
    if (W <= 31 || W >= 127 && W <= 159) {
      continue;
    }
    if (W >= 8203 && W <= 8207 || W === 65279) {
      continue;
    }
    if (W >= 768 && W <= 879 || W >= 6832 && W <= 6911 || W >= 7616 && W <= 7679 || W >= 8400 && W <= 8447 || W >= 65056 && W <= 65071) {
      continue;
    }
    if (W >= 55296 && W <= 57343) {
      continue;
    }
    if (W >= 65024 && W <= 65039) {
      continue;
    }
    if (Ut4.test(I)) {
      continue;
    }
    if (sO2.default().test(I)) {
      G += 2;
      continue;
    }
    G += lO1(W, Y);
  }
  return G;
}