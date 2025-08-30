async function uB6(A) {
  try {
    if (!(await Ej2())) {
      throw new Error("Failed to create backup of Terminal.app preferences, bailing out");
    }
    let {
      stdout: Q,
      code: Z
    } = await Q2("defaults", ["read", "com.apple.Terminal", "Default Window Settings"]);
    if (Z !== 0 || !Q.trim()) {
      throw new Error("Failed to read default Terminal.app profile");
    }
    let {
      stdout: G,
      code: Y
    } = await Q2("defaults", ["read", "com.apple.Terminal", "Startup Window Settings"]);
    if (Y !== 0 || !G.trim()) {
      throw new Error("Failed to read startup Terminal.app profile");
    }
    let I = false;
    let W = Q.trim();
    let J = await qj2(W);
    let X = await Nj2(W);
    if (J || X) {
      I = true;
    }
    let F = G.trim();
    if (F !== W) {
      let V = await qj2(F);
      let K = await Nj2(F);
      if (V || K) {
        I = true;
      }
    }
    if (!I) {
      throw new Error("Failed to enable Option as Meta key or disable audio bell for any Terminal.app profile");
    }
    await Q2("killall", ["cfprefsd"]);
    z71();
    return `${eB("success", A)("Configured Terminal.app settings:")}${PG}${eB("success", A)("- Enabled \"Use Option as Meta key\"")}${PG}${eB("success", A)("- Switched to visual bell")}${PG}${o1.dim("Option+Enter will now enter a newline.")}${PG}${o1.dim("You must restart Terminal.app for changes to take effect.", A)}${PG}`;
  } catch (B) {
    w1(B instanceof Error ? B : new Error(String(B)));
    let Q = await QT1();
    let Z = "Failed to enable Option as Meta key for Terminal.app.";
    if (Q.status === "restored") {
      throw new Error(`${Z} Your settings have been restored from backup.`);
    } else if (Q.status === "failed") {
      throw new Error(`${Z} Restoring from backup failed, try manually with: defaults import com.apple.Terminal ${Q.backupPath}`);
    } else {
      throw new Error(`${Z} No backup was available to restore from.`);
    }
  }
}