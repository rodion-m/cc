function LZ9(A) {
  if (A === "git") {
    let B = ["C:\\Program Files\\Git\\cmd\\git.exe", "C:\\Program Files (x86)\\Git\\cmd\\git.exe"];
    for (let Q of B) {
      if (yr1(Q)) {
        return Q;
      }
    }
  }
  try {
    return kr1(`where.exe ${A}`, {
      stdio: "pipe",
      encoding: "utf8"
    }).trim().split(`\r
`)[0] || null;
  } catch {
    return null;
  }
}