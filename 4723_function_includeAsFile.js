_includeAsFile(A) {
    let B = A && A[this._statsProp];
    return B && this._wantsEverything && !B.isDirectory();
  }