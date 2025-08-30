() => {
  process.on("SIGINT", () => {
    t9(0);
  });
  process.on("SIGTERM", () => {
    t9(143);
  });
}