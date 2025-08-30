renderToolUseMessage({
    notebook_path: A,
    cell_id: B,
    new_source: Q,
    cell_type: Z,
    edit_mode: G
  }, {
    verbose: Y
  }) {
    if (!A || !Q || !Z) {
      return null;
    }
    if (Y) {
      return `${A}@${B}, content: ${Q.slice(0, 30)}…, cell_type: ${Z}, edit_mode: ${G ?? "replace"}`;
    }
    return `${SK(A)}@${B}`;
  }