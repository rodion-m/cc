function zM(A, B) {
  if (B) {
    if (CV.escapeTest.test(A)) {
      return A.replace(CV.escapeReplace, _o2);
    }
  } else if (CV.escapeTestNoEncode.test(A)) {
    return A.replace(CV.escapeReplaceNoEncode, _o2);
  }
  return A;
}