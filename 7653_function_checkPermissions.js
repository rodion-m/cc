async checkPermissions(A, B) {
    return ai(MS, A, B.getToolPermissionContext());
  }