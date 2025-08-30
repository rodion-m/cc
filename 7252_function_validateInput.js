async validateInput({
    file_path: A
  }, {
    readFileState: B
  }) {
    let Q = P7(A);
    if (zC(Q)) {
      return {
        result: false,
        message: "File is in a directory that is ignored by your project configuration.",
        errorCode: 1
      };
    }
    let Z = M1();
    if (!Z.existsSync(Q)) {
      return {
        result: true
      };
    }
    let G = B.get(Q);
    if (!G) {
      return {
        result: false,
        message: "File has not been read yet. Read it first before writing to it.",
        errorCode: 2
      };
    }
    if (Z.statSync(Q).mtimeMs > G.timestamp) {
      return {
        result: false,
        message: "File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.",
        errorCode: 3
      };
    }
    return {
      result: true
    };
  }