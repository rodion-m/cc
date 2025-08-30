function wj2() {
  let {
    inProgress: A,
    backupPath: B
  } = vB6();
  if (!A) {
    return {
      status: "no_backup"
    };
  }
  if (!B || !M1().existsSync(B)) {
    no();
    return {
      status: "no_backup"
    };
  }
  try {
    M1().copyFileSync(B, ZT1());
    no();
    return {
      status: "restored"
    };
  } catch (Q) {
    w1(new Error(`Failed to restore iTerm2 settings with: ${Q}`));
    no();
    return {
      status: "failed",
      backupPath: B
    };
  }
}