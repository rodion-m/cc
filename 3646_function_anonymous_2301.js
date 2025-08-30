() => {
  if (process.versions.bun !== undefined || process.env.BUN_INSTALL !== undefined) {
    return true;
  }
  return false;
}