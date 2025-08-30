removeListener(A, B) {
    let Q = this.listeners[A];
    let Z = Q.indexOf(B);
    if (Z === -1) {
      return;
    }
    if (Z === 0 && Q.length === 1) {
      Q.length = 0;
    } else {
      Q.splice(Z, 1);
    }
  }