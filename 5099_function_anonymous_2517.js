async A => {
  if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX || process.env.DISABLE_TELEMETRY || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) {
    return false;
  }
  let B = await Qu();
  if (!B) {
    return false;
  }
  let Q = B.checkGate(A);
  cN2[A] = Q;
  return Q;
}