renderToolUseMessage({
    pattern: A,
    path: B
  }, {
    verbose: Q
  }) {
    if (!A) {
      return null;
    }
    let Z = B ? ON5(B) ? B : TN5(BA(), B) : undefined;
    let G = Z ? RN5(BA(), Z) : undefined;
    return `pattern: "${A}"${G || Q ? `, path: "${Q ? Z : G}"` : ""}`;
  }