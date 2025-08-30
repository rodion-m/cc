function ApB() {
  let A = D9();
  let B = A.enableAllProjectMcpServers !== undefined;
  let Q = A.enabledMcpjsonServers && A.enabledMcpjsonServers.length > 0;
  let Z = A.disabledMcpjsonServers && A.disabledMcpjsonServers.length > 0;
  if (!B && !Q && !Z) {
    return;
  }
  try {
    let G = $G("localSettings") || {};
    let Y = {};
    let I = [];
    if (B && G.enableAllProjectMcpServers === undefined) {
      Y.enableAllProjectMcpServers = A.enableAllProjectMcpServers;
      I.push("enableAllProjectMcpServers");
    } else if (B) {
      I.push("enableAllProjectMcpServers");
    }
    if (Q && A.enabledMcpjsonServers) {
      let W = G.enabledMcpjsonServers || [];
      Y.enabledMcpjsonServers = [...new Set([...W, ...A.enabledMcpjsonServers])];
      I.push("enabledMcpjsonServers");
    }
    if (Z && A.disabledMcpjsonServers) {
      let W = G.disabledMcpjsonServers || [];
      Y.disabledMcpjsonServers = [...new Set([...W, ...A.disabledMcpjsonServers])];
      I.push("disabledMcpjsonServers");
    }
    if (Object.keys(Y).length > 0) {
      y4("localSettings", Y);
    }
    if (I.length > 0) {
      let W = D9();
      let {
        enableAllProjectMcpServers: J,
        enabledMcpjsonServers: X,
        disabledMcpjsonServers: F,
        ...V
      } = W;
      if (I.includes("enableAllProjectMcpServers") || I.includes("enabledMcpjsonServers") || I.includes("disabledMcpjsonServers")) {
        u8(V);
      }
    }
    J1("tengu_migrate_mcp_approval_fields_success", {
      migratedCount: I.length
    });
  } catch {
    J1("tengu_migrate_mcp_approval_fields_error", {});
  }
}