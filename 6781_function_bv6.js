function bv6() {
  let A = parseInt(process.env.MCP_OAUTH_CALLBACK_PORT || "", 10);
  if (A > 0) {
    return A;
  } else {
    return undefined;
  }
}