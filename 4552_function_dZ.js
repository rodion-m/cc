function dZ() {
  if (process.env.CLAUDE_CODE_USE_BEDROCK) {
    return "bedrock";
  } else if (process.env.CLAUDE_CODE_USE_VERTEX) {
    return "vertex";
  } else {
    return "firstParty";
  }
}