function G3() {
  return new Promise(A => {
    process.stdout.write("[2J[3J[H", () => {
      A();
    });
  });
}