calculateDefaultRetryTimeoutMillis(A, B) {
    let G = B - A;
    let Y = Math.min(Math.pow(2, G) * 0.5, 8);
    let I = 1 - Math.random() * 0.25;
    return Y * I * 1000;
  }