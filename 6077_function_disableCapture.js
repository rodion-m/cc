disableCapture(A) {
    let B = t1.lengthBytesUTF8(A);
    let Q = t1._malloc(B + 1);
    t1.stringToUTF8(A, Q, B + 1);
    t1._ts_query_disable_capture(this[0], Q, B);
    t1._free(Q);
  }