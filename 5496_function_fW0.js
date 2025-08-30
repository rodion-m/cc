function fW0(A, B) {
  if (B === 0) {
    return `[Pasted text #${A}]`;
  }
  return `[Pasted text #${A} +${B} lines]`;
}