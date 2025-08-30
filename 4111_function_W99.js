async function W99() {
  if (process.platform !== "darwin" || P8A) {
    return;
  }
  P8A = true;
  let A = nH1();
  if (A.mode !== "builtin" || RK()) {
    return;
  }
  let B = A.command;
  if (!(await Q2("codesign", ["-vv", "-d", B], {
    preserveOutputOnError: false
  })).stdout.split(`
`).find(G => G.includes("linker-signed"))) {
    return;
  }
  try {
    let G = await Q2("codesign", ["--sign", "-", "--force", "--preserve-metadata=entitlements,requirements,flags,runtime", B]);
    if (G.code !== 0) {
      w1(new Error(`Failed to sign ripgrep: ${G.stdout} ${G.stderr}`));
    }
    let Y = await Q2("xattr", ["-d", "com.apple.quarantine", B]);
    if (Y.code !== 0) {
      w1(new Error(`Failed to remove quarantine: ${Y.stdout} ${Y.stderr}`));
    }
  } catch (G) {
    w1(G);
  }
}