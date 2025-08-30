function DX4(A) {
  if (dZ() === "firstParty") {
    return !A.includes("claude-3-");
  } else {
    return A.includes("claude-opus-4") || A.includes("claude-sonnet-4");
  }
}