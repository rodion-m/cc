A => {
  if (A.length === 0) {
    return A;
  }
  let B = A[A.length - 1];
  switch (B.type) {
    case "separator":
      A = A.slice(0, A.length - 1);
      return eo(A);
      break;
    case "number":
      let Q = B.value[B.value.length - 1];
      if (Q === "." || Q === "-") {
        A = A.slice(0, A.length - 1);
        return eo(A);
      }
    case "string":
      let Z = A[A.length - 2];
      if (Z?.type === "delimiter") {
        A = A.slice(0, A.length - 1);
        return eo(A);
      } else if (Z?.type === "brace" && Z.value === "{") {
        A = A.slice(0, A.length - 1);
        return eo(A);
      }
      break;
    case "delimiter":
      A = A.slice(0, A.length - 1);
      return eo(A);
      break;
  }
  return A;
}