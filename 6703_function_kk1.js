function kk1() {
  if (JQ() === "linux") {
    return {
      ...process.env,
      DISPLAY: ""
    };
  }
  return;
}