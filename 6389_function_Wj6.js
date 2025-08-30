function Wj6(A, B) {
  if (B !== 0) {
    return;
  }
  if (A.match(/^\s*git\s+commit\b/)) {
    J1("tengu_git_operation", {
      operation: "commit"
    });
    Kt0()?.add(1);
  } else if (A.match(/^\s*gh\s+pr\s+create\b/)) {
    J1("tengu_git_operation", {
      operation: "pr_create"
    });
    Vt0()?.add(1);
  }
}