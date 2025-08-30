() => {
  try {
    a7("cursor --version");
    return true;
  } catch {
    return false;
  }
}