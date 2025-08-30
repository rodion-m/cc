A => {
  if (typeof A !== "string") {
    throw new TypeError("invalid pattern");
  }
  if (A.length > 65536) {
    throw new TypeError("pattern is too long");
  }
}