once(A, B) {
    (kA(this, DP, "f")[A] ||= []).push({
      listener: B,
      once: true
    });
    return this;
  }