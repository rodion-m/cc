(CvQ, fp1) => {
  var bp1 = /([()\][%!^"`<>&|;, *?])/g;
  function zvQ(A) {
    A = A.replace(bp1, "^$1");
    return A;
  }
  function DvQ(A, B) {
    A = `${A}`;
    A = A.replace(/(?=(\\+?)?)\1"/g, "$1$1\\\"");
    A = A.replace(/(?=(\\+?)?)\1$/, "$1$1");
    A = `"${A}"`;
    A = A.replace(bp1, "^$1");
    if (B) {
      A = A.replace(bp1, "^$1");
    }
    return A;
  }
  CvQ.command = zvQ;
  CvQ.argument = DvQ;
}