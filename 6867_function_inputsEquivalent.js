inputsEquivalent(A, B) {
    let Q = Z => ({
      file_path: Z.file_path,
      edits: NZ1(Z.edits)
    });
    return Sy1(Q(A), Q(B));
  }