async checkPermissions(A, B) {
    return KI.checkPermissions({
      file_path: A.file_path,
      old_string: "",
      new_string: ""
    }, B);
  }