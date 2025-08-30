function Sz1(A) {
  let B = g2();
  if (B?.disabledMcpjsonServers?.includes(A)) {
    return "rejected";
  }
  if (B?.enabledMcpjsonServers?.includes(A) || B?.enableAllProjectMcpServers) {
    return "approved";
  }
  return "pending";
}