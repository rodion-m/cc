function Mq6(A) {
  let B = process.env.ANTHROPIC_AUTH_TOKEN || eg();
  if (B) {
    A.Authorization = `Bearer ${B}`;
  }
}