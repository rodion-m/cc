userFacingName(A) {
    if (!A) {
      return "Update";
    }
    if (A.old_string === "") {
      return "Create";
    }
    return "Update";
  }