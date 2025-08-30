function IBB(A) {
  try {
    process.kill(A, 0);
    return true;
  } catch {
    return false;
  }
}