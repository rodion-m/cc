async (A, B) => {
  if (process.env.CLAUDE_CODE_IDE_HOST_OVERRIDE) {
    return process.env.CLAUDE_CODE_IDE_HOST_OVERRIDE;
  }
  if (JQ() !== "wsl" || !A) {
    return "127.0.0.1";
  }
  try {
    let Z = d_6("ip route show | grep -i default", {
      encoding: "utf8"
    }).match(/default via (\d+\.\d+\.\d+\.\d+)/);
    if (Z) {
      let G = Z[1];
      if (await vD0(G, B)) {
        return G;
      }
    }
  } catch (Q) {}
  return "127.0.0.1";
}