normalizeFileUri(A) {
    let B = ["file://", "_claude_fs_right:", "_claude_fs_left:"];
    for (let Q of B) {
      if (A.startsWith(Q)) {
        return A.slice(Q.length);
      }
    }
    return A;
  }