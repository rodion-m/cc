userFacingName(A) {
    if (A?.subagent_type && A.subagent_type !== Vb1.agentType) {
      return A.subagent_type;
    }
    return "Task";
  }