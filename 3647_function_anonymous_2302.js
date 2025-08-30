() => {
  try {
    return M1().existsSync("/proc/sys/fs/binfmt_misc/WSLInterop");
  } catch (A) {
    return false;
  }
}