(A, B) => {
    let Q = B[0];
    if (Q) {
      return {
        ...A,
        old_string: Q.old_string,
        new_string: Q.new_string,
        replace_all: Q.replace_all
      };
    }
    return A;
  }