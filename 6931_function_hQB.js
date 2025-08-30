function hQB(A) {
  let B = A.message;
  if (B.includes("<!DOCTYPE html") || B.includes("<html")) {
    let Q = B.match(/<title>([^<]+)<\/title>/);
    if (Q && Q[1]) {
      return Q[1].trim();
    }
    return "";
  }
  return A.message;
}