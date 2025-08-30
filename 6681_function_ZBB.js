function ZBB(A, B) {
  let Q = A.match(/^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(.*)$/);
  if (Q) {
    return Q[1] === B;
  }
  return true;
}