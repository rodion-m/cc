function EO5(A) {
  switch (A.length) {
    case 0:
      return "";
    case 1:
      return o1.bold(A[0]);
    case 2:
      return o1.bold(A[0]) + " and " + o1.bold(A[1]);
    default:
      return o1.bold(A.slice(0, -1).join(", ")) + ", and " + o1.bold(A.slice(-1)[0]);
  }
}