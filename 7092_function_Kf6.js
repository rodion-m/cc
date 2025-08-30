async function Kf6() {
  if (RK()) {
    let A = await Q2("which", ["claude"]);
    if (A.code === 0 && A.stdout) {
      return A.stdout.trim();
    }
    if (M1().existsSync(Dm(ue(), ".local/bin/claude"))) {
      return Dm(ue(), ".local/bin/claude");
    }
    return "native";
  }
  try {
    return process.argv[0] || "unknown";
  } catch {
    return "unknown";
  }
}