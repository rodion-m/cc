function fU5(A, B = null) {
  let Q = [];
  let Z = A?.find(G => G.name === "ide");
  if (Z) {
    let G = uD0(Z) ?? "IDE";
    if (Z.type === "connected") {
      Q.push({
        label: `Connected to ${G} extension`,
        type: "check"
      });
    } else {
      Q.push({
        label: `Not connected to ${G}`,
        type: "error"
      });
    }
  }
  if (B) {
    let G = wM(B.ideType);
    if (B.installed) {
      if (Z && Z.type === "connected" && B.installedVersion !== Z.serverInfo?.version) {
        Q.push({
          label: `Installed ${G} extension version ${B.installedVersion} (server version: ${Z.serverInfo?.version})`,
          type: "info"
        });
      } else if (lU(B.ideType) && Z?.type !== "connected") {
        Q.push({
          label: `Installed ${G} plugin but connection is not established.
Please restart your IDE or try installing from https://docs.anthropic.com/s/claude-code-jetbrains`,
          type: "info"
        });
      } else {
        Q.push({
          label: `Installed ${G} extension`,
          type: "check"
        });
      }
    }
    if (B.error) {
      if (lU(B.ideType)) {
        Q.push({
          label: `Error installing ${G} plugin: ${B.error}
Please restart your IDE or try installing from https://docs.anthropic.com/s/claude-code-jetbrains`,
          type: "error"
        });
      } else {
        Q.push({
          label: `Error installing ${G} extension: ${B.error}
Please restart your IDE and try again.`,
          type: "error"
        });
      }
    }
  }
  return {
    title: "IDE Integration",
    command: "/config",
    items: Q
  };
}