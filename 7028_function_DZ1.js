function DZ1(A) {
  let B = new RegExp(`<(${sb6.join("|")})>.*?</\\1>
?`, "gs");
  return A.replace(B, "").trim();
}