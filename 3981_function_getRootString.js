getRootString(A) {
    if (A.startsWith("/")) {
      return "/";
    } else {
      return "";
    }
  }