function OK(A, B) {
  if (!A.existsSync(B)) {
    return {
      resolvedPath: B,
      isSymlink: false
    };
  }
  try {
    let Q = A.realpathSync(B);
    return {
      resolvedPath: Q,
      isSymlink: Q !== B
    };
  } catch (Q) {
    return {
      resolvedPath: B,
      isSymlink: false
    };
  }
}