function gv6() {
  return parseInt(process.env.MCP_TOOL_TIMEOUT || "", 10) || 100000000;
}