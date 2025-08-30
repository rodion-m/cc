function $N2() {
  if (I9(process.env.CLAUDE_CODE_USE_BEDROCK) || I9(process.env.CLAUDE_CODE_USE_VERTEX)) {
    return false;
  }
  if (o2()) {
    return false;
  }
  return true;
}