_hasReadPermissions(A) {
    if (this.options.ignorePermissionErrors) {
      return true;
    }
    return Boolean(Number(A.mode) & 256);
  }