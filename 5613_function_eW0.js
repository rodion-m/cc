function eW0(A, B) {
  if (!A || typeof A !== "object" || Array.isArray(A)) {
    return A;
  }
  return Object.defineProperty(A, "_request_id", {
    value: B.headers.get("request-id"),
    enumerable: false
  });
}