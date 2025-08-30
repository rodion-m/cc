function vB6() {
  let A = V0();
  return {
    inProgress: A.iterm2SetupInProgress ?? false,
    backupPath: A.iterm2BackupPath || null
  };
}