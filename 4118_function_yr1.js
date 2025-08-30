function yr1(A) {
  try {
    kr1(`dir "${A}"`, {
      stdio: "pipe"
    });
    return true;
  } catch {
    return false;
  }
}