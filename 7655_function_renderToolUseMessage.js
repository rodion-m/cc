renderToolUseMessage({
    pattern: A,
    path: B,
    glob: Q,
    type: Z,
    output_mode: G = "files_with_matches",
    head_limit: Y
  }, {
    verbose: I
  }) {
    if (!A) {
      return null;
    }
    let {
      absolutePath: W,
      relativePath: J
    } = So1(B);
    let X = [`pattern: "${A}"`];
    if (J || I) {
      X.push(`path: "${I ? W : J}"`);
    }
    if (Q) {
      X.push(`glob: "${Q}"`);
    }
    if (Z) {
      X.push(`type: "${Z}"`);
    }
    if (G !== "files_with_matches") {
      X.push(`output_mode: "${G}"`);
    }
    if (Y !== undefined) {
      X.push(`head_limit: ${Y}`);
    }
    return X.join(", ");
  }