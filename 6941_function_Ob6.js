function Ob6(A) {
  if (!(A instanceof F4)) {
    return false;
  }
  return A.status === 529 || (A.message?.includes("\"type\":\"overloaded_error\"") ?? false);
}