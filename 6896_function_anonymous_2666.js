A => {
  let B = "";
  for (let Q = 0; Q < A; Q++) {
    B += A5.eraseLine + (Q < A - 1 ? A5.cursorUp() : "");
  }
  if (A) {
    B += A5.cursorLeft;
  }
  return B;
}