async function QT1() {
  let {
    inProgress: A,
    backupPath: B
  } = yB6();
  if (!A) {
    return {
      status: "no_backup"
    };
  }
  if (!B || !M1().existsSync(B)) {
    z71();
    return {
      status: "no_backup"
    };
  }
  try {
    let {
      code: Q
    } = await Q2("defaults", ["import", "com.apple.Terminal", B]);
    if (Q !== 0) {
      return {
        status: "failed",
        backupPath: B
      };
    }
    await Q2("killall", ["cfprefsd"]);
    z71();
    return {
      status: "restored"
    };
  } catch (Q) {
    w1(new Error(`Failed to restore Terminal.app settings with: ${Q}`));
    z71();
    return {
      status: "failed",
      backupPath: B
    };
  }
}