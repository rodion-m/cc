function kcB() {
  ycB.useEffect(() => {
    let A = Math.round(process.uptime() * 1000);
    J1("tengu_timer", {
      event: "startup",
      durationMs: A
    });
  }, []);
}