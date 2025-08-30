renderToolResultMessage(A, B, Q) {
    let Z = {
      stdout: A.stdout,
      stderr: A.stderr,
      isImage: false,
      sandbox: false,
      returnCodeInterpretation: A.error || undefined
    };
    return fd.createElement(tu, {
      content: Z,
      verbose: Q.verbose
    });
  }