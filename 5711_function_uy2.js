function uy2(A) {
  return A.type === "tool_use" || A.type === "server_tool_use";
}