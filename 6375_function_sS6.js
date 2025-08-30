function sS6(A) {
  let B = A.trim();
  if (B.endsWith(" 2>&1")) {
    B = B.slice(0, -5).trim();
  }
  if (pS6(B)) {
    return true;
  }
  for (let Q of aS6) {
    if (Q.test(B)) {
      if (B.includes("git") && /\s-c[\s=]/.test(B)) {
        return false;
      }
      if (B.includes("git") && /\s--exec-path[\s=]/.test(B)) {
        return false;
      }
      if (B.includes("git") && /\s--config-env[\s=]/.test(B)) {
        return false;
      }
      return true;
    }
  }
  return false;
}