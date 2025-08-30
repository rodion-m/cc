#m(A, B, Q, Z) {
    let G = B.name;
    B.#I = B.#I & EQ1 | ps1(A);
    if (G !== A.name) {
      B.name = A.name;
    }
    if (Q !== Z.provisional) {
      if (Q === Z.length - 1) {
        Z.pop();
      } else {
        Z.splice(Q, 1);
      }
      Z.unshift(B);
    }
    Z.provisional++;
    return B;
  }