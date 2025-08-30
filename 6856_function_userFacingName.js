userFacingName(A) {
    if (!A || !A.edits) {
      return "Update";
    }
    if (HQB(A.edits)) {
      return "Create";
    }
    return "Update";
  }