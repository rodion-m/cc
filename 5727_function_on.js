on(A, B) {
    (kA(this, DP, "f")[A] ||= []).push({
      listener: B
    });
    return this;
  }