stringIndexToDisplayWidth(A, B) {
    if (B <= 0) {
      return 0;
    }
    if (B >= A.length) {
      return B3(A);
    }
    return B3(A.substring(0, B));
  }