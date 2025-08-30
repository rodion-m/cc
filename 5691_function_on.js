on(A, B) {
    (kA(this, zP, "f")[A] ||= []).push({
      listener: B
    });
    return this;
  }