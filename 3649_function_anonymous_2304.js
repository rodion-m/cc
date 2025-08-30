() => {
  if (process.platform !== "linux") {
    return false;
  }
  let A = M1();
  try {
    if (A.existsSync("/lib/libc.musl-x86_64.so.1") || A.existsSync("/lib/libc.musl-aarch64.so.1")) {
      return true;
    }
    let B = a7("ldd /bin/ls 2>/dev/null");
    return B !== null && B.includes("musl");
  } catch {
    x1("musl detection failed, assuming glibc");
    return false;
  }
}