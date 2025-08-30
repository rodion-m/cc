(A, B = {}) => {
  if (!Array.isArray(A)) {
    A = [A];
  }
  for (let Q of A) {
    if (new FC(Q, B).hasMagic()) {
      return true;
    }
  }
  return false;
}