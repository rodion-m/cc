function yB6() {
  let A = V0();
  return {
    inProgress: A.appleTerminalSetupInProgress ?? false,
    backupPath: A.appleTerminalBackupPath || null
  };
}