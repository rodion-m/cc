() => {
  try {
    a7("windsurf --version");
    return true;
  } catch {
    return false;
  }
}