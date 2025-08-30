function l2B(A, B) {
  let Q = A.client_secret !== undefined;
  if (B.length === 0) {
    if (Q) {
      return "client_secret_post";
    } else {
      return "none";
    }
  }
  if (Q && B.includes("client_secret_basic")) {
    return "client_secret_basic";
  }
  if (Q && B.includes("client_secret_post")) {
    return "client_secret_post";
  }
  if (B.includes("none")) {
    return "none";
  }
  if (Q) {
    return "client_secret_post";
  } else {
    return "none";
  }
}