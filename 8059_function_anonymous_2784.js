(A, B) => {
    let Q = B[0];
    if (Q) {
      return {
        ...A,
        content: Q.new_string
      };
    }
    return A;
  }