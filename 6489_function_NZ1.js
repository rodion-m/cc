function NZ1(A) {
  return A.map(({
    old_string: B,
    new_string: Q,
    replace_all: Z = false
  }) => ({
    old_string: B,
    new_string: Q,
    replace_all: Z
  }));
}