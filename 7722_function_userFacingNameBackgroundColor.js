userFacingNameBackgroundColor(A) {
    if (!A?.subagent_type) {
      return;
    }
    return m11(A.subagent_type);
  }