slashSplit(A) {
    if (this.preserveMultipleSlashes) {
      return A.split("/");
    } else if (this.isWindows && /^\/\/[^\/]+/.test(A)) {
      return ["", ...A.split(/\/+/)];
    } else {
      return A.split(/\/+/);
    }
  }