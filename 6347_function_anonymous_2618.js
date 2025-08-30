A => {
    let Q = N1B(A, new Set(["-e", "--regexp", "-f", "--file", "--exclude", "--include", "--exclude-dir", "--include-dir", "-m", "--max-count"]));
    if (Q.length === 0 && A.some(Z => ["-r", "-R", "--recursive"].includes(Z))) {
      return ["."];
    }
    return Q;
  }