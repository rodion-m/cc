async function vyB() {
  if (process.env.VISUAL) {
    return process.env.VISUAL;
  }
  if (process.env.EDITOR) {
    return process.env.EDITOR;
  }
  if (process.platform === "darwin") {
    return "open -t";
  } else if (process.platform === "win32") {
    return "notepad";
  } else {
    return "nano";
  }
}