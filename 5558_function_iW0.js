function iW0() {
  let {
    crypto: A
  } = globalThis;
  if (A?.randomUUID) {
    iW0 = A.randomUUID.bind(A);
    return A.randomUUID();
  }
  let B = new Uint8Array(1);
  let Q = A ? () => A.getRandomValues(B)[0] : () => Math.random() * 255 & 255;
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, Z => (+Z ^ Q() & 15 >> +Z / 4).toString(16));
}