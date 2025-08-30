inputsEquivalent(A, B) {
    return Sy1({
      file_path: A.file_path,
      edits: [{
        old_string: A.old_string,
        new_string: A.new_string,
        replace_all: A.replace_all ?? false
      }]
    }, {
      file_path: B.file_path,
      edits: [{
        old_string: B.old_string,
        new_string: B.new_string,
        replace_all: B.replace_all ?? false
      }]
    });
  }