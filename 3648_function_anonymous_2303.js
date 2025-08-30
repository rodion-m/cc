() => {
  try {
    if (!m6A()) {
      return false;
    }
    let {
      cmd: A
    } = Ws1.findActualExecutable("npm", []);
    return A.startsWith("/mnt/c/");
  } catch (A) {
    return false;
  }
}