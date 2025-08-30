class tz extends Error {
  constructor(A) {
    super(A ?? "Unauthorized");
  }
}