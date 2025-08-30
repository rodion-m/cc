async function HS5() {
  let A = [];
  let B = 0;
  x1("Attempting to remove global npm installation of @anthropic/claude-code");
  let {
    code: Q,
    stderr: Z
  } = await P3("npm", ["uninstall", "-g", "@anthropic/claude-code"], {
    cwd: M1().cwd()
  });
  if (Q === 0) {
    B++;
    x1("Removed global npm installation");
  } else if (Z && !Z.includes("npm ERR! code E404")) {
    A.push("Failed to remove global npm installation");
    zA(`Failed to uninstall global npm package: ${Z}`);
  }
  let G = M1();
  let Y = RpB(OpB(), ".claude", "local");
  if (G.existsSync(Y)) {
    try {
      G.rmSync(Y, {
        recursive: true,
        force: true
      });
      B++;
      x1(`Removed local installation at ${Y}`);
    } catch (I) {
      A.push(`Failed to remove ${Y}: ${I}`);
      zA(`Failed to remove local installation: ${I}`);
    }
  }
  await zS5();
  return {
    removed: B,
    errors: A
  };
}