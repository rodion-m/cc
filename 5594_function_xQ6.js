function xQ6(A, B) {
  for (let G = B ?? 0; G < A.length; G++) {
    if (A[G] === 10) {
      return {
        preceding: G,
        index: G + 1,
        carriage: false
      };
    }
    if (A[G] === 13) {
      return {
        preceding: G,
        index: G + 1,
        carriage: true
      };
    }
  }
  return null;
}