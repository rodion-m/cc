function Co(A) {
  let B = false;
  return {
    filtered: A.filter(Z => {
      if (nN2.test(Z)) {
        B = true;
        return false;
      }
      return true;
    }),
    hadAlias: B
  };
}