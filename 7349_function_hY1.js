function hY1() {
  if (process.env.TERM === "xterm-ghostty") {
    return ["·", "✢", "✳", "✶", "✻", "*"];
  }
  if (process.platform === "darwin") {
    return ["·", "✢", "✳", "✶", "✻", "✽"];
  } else {
    return ["·", "✢", "*", "✶", "✻", "✽"];
  }
}