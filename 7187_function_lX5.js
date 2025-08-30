function lX5(A) {
  let {
    name: B,
    description: Q,
    model: Z
  } = A;
  if (!B || typeof B !== "string") {
    return "Missing required \"name\" field in frontmatter";
  }
  if (!Q || typeof Q !== "string") {
    return "Missing required \"description\" field in frontmatter";
  }
  if (Z && typeof Z === "string" && !a61.includes(Z)) {
    return `Invalid model "${Z}". Valid options: ${a61.join(", ")}`;
  }
  return "Unknown parsing error";
}