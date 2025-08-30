renderToolUseMessage({
    file_path: A,
    offset: B,
    limit: Q
  }, {
    verbose: Z
  }) {
    if (!A) {
      return null;
    }
    if (Z) {
      return `file_path: "${A}"${B ? `, offset: ${B}` : ""}${Q ? `, limit: ${Q}` : ""}`;
    }
    return SK(A);
  }