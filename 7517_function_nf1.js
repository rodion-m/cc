function nf1(A) {
  if (A.startsWith("win32")) {
    return "claude.exe";
  } else {
    return "claude";
  }
}