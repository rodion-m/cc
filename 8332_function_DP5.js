function DP5() {
  let A = JQ();
  if (!ts1.includes(A)) {
    throw new Error(`Unsupported platform: ${A} - Claude Desktop integration only works on macOS and WSL.`);
  }
  if (A === "macos") {
    return XP0.join(TlB.homedir(), "Library", "Application Support", "Claude", "claude_desktop_config.json");
  }
  let B = process.env.USERPROFILE ? process.env.USERPROFILE.replace(/\\/g, "/") : null;
  if (B) {
    let Z = `/mnt/c${B.replace(/^[A-Z]:/, "")}/AppData/Roaming/Claude/claude_desktop_config.json`;
    if (M1().existsSync(Z)) {
      return Z;
    }
  }
  try {
    if (M1().existsSync("/mnt/c/Users")) {
      let Z = M1().readdirSync("/mnt/c/Users");
      for (let G of Z) {
        if (G.name === "Public" || G.name === "Default" || G.name === "Default User" || G.name === "All Users") {
          continue;
        }
        let Y = XP0.join("/mnt/c/Users", G.name, "AppData", "Roaming", "Claude", "claude_desktop_config.json");
        if (M1().existsSync(Y)) {
          return Y;
        }
      }
    }
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
  }
  throw new Error("Could not find Claude Desktop config file in Windows. Make sure Claude Desktop is installed on Windows.");
}