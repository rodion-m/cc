userFacingName(A) {
    if (!A) {
      return "Bash";
    }
    if ("sandbox" in A ? !!A.sandbox : false) {
      return "SandboxedBash";
    } else {
      return "Bash";
    }
  }