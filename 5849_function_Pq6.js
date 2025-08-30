function Pq6() {
  if (Jr2 || !process.stdout.isTTY) {
    return;
  }
  Jr2 = true;
  process.stdout.on("resize", () => {
    hK0 = {
      columns: process.stdout.columns || 80,
      rows: process.stdout.rows || 24
    };
    jj1.forEach(A => A());
  });
}