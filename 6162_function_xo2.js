function xo2(A) {
  try {
    A = encodeURI(A).replace(CV.percentDecode, "%");
  } catch {
    return null;
  }
  return A;
}