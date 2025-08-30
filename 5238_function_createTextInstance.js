createTextInstance(A, B, Q) {
    if (!Q.isInsideText) {
      throw new Error(`Text string "${A}" must be rendered inside <Text> component`);
    }
    return JR2(A);
  }