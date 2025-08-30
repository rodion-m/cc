function cK0(A) {
  if (/\d\s*<<\s*\d/.test(A) || /\[\[\s*\d+\s*<<\s*\d+\s*\]\]/.test(A) || /\$\(\(.*<<.*\)\)/.test(A)) {
    return false;
  }
  return /<<-?\s*(?:(['"]?)(\w+)\1|\\(\w+))/.test(A);
}