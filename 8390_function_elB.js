async function elB() {
  if (!(await _W("force_local_installation_migration")) || !!U_() || !!print || !!I9(false) || !true || !!dv()) {
    return;
  }
  console.log(o1.yellow("⚠️ Migrating Claude CLI to local installation..."));
  console.log("This improves auto-updates and removes dependency on global npm permissions.");
  console.log("Your existing configuration and history will be preserved.");
  try {
    J1("tengu_forced_migration_start", {
      gateControlled: true
    });
    await new Promise(B => {
      let {
        waitUntilExit: Q
      } = K5(RW1.createElement(h7, null, RW1.createElement(P01, null)));
      Q().then(() => {
        B();
      });
    });
    J1("tengu_forced_migration_success", {
      gateControlled: true
    });
    console.log(o1.green("✅ Migration complete!"));
    console.log("Please restart Claude CLI to use the new installation.");
    process.exit(0);
  } catch (B) {
    let Q = B instanceof Error ? B : new Error(String(B));
    w1(Q);
    J1("tengu_forced_migration_failure", {
      gateControlled: true
    });
    console.log(o1.red("⚠️ Migration encountered an error, continuing with global installation."));
  }
}