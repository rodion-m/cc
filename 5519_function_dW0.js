function dW0(A) {
  let B = A.toString();
  if (B.includes("[I")) {
    mW0 = true;
    Lu.forEach(Q => Q(true));
  }
  if (B.includes("[O")) {
    mW0 = false;
    Lu.forEach(Q => Q(false));
  }
}