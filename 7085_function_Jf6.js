function Jf6() {
  try {
    if (M1().existsSync(zm())) {
      if (M1().readFileSync(zm(), {
        encoding: "utf8"
      }) === `${process.pid}`) {
        M1().unlinkSync(zm());
      }
    }
  } catch (A) {
    w1(A);
  }
}