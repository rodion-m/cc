function hS6(A) {
  let B = Xz0(A);
  if (B !== null) {
    return {
      type: "prefix",
      prefix: B
    };
  } else {
    return {
      type: "exact",
      command: A
    };
  }
}