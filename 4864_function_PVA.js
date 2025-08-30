function PVA(A, B) {
  if (A.startsWith(`${MN}${MN}`)) {
    return {
      relativePattern: A.slice(1),
      root: MN
    };
  } else if (A.startsWith(`~${MN}`)) {
    return {
      relativePattern: A.slice(1),
      root: kI9()
    };
  } else if (A.startsWith(MN)) {
    return {
      relativePattern: A,
      root: vI9(B)
    };
  }
  let Q = A;
  if (A.startsWith(`.${MN}`)) {
    Q = A.slice(2);
  }
  return {
    relativePattern: Q,
    root: null
  };
}