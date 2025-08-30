function ES6(A, B) {
  let Z = ZN().get(A);
  if (!Z) {
    return;
  }
  Z.status = B.code === 0 ? "completed" : "failed";
  x1(`Shell ${A} completed: status=${Z.status}, code=${B.code}, interrupted=${B.interrupted}`);
  if (B.code === 143) {
    x1(`Shell ${A} exited with code 143 (SIGTERM) - likely terminated by timeout or explicit kill`);
  }
  Z.result = {
    code: B.code,
    interrupted: B.interrupted
  };
  Ey1(Xp());
}