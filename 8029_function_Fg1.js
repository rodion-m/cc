function Fg1(A, B, Q, Z) {
  return {
    filePath: A,
    edits: [{
      old_string: B,
      new_string: Q,
      replace_all: Z
    }],
    editMode: "single"
  };
}