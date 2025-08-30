once(A, B) {
    (kA(this, zP, "f")[A] ||= []).push({
      listener: B,
      once: true
    });
    return this;
  }