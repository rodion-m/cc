async function BP(A, B) {
  if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX || process.env.DISABLE_TELEMETRY || process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) {
    return B;
  }
  let Q = await Qu();
  if (!Q) {
    return B;
  }
  let Z = Q.getDynamicConfig(A);
  if (Object.keys(Z.value).length === 0) {
    return B;
  }
  return Z.value;
}