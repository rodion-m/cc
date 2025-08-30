function Z0B() {
  Q0B.useEffect(() => {
    let A = () => {
      if (nM1()) {
        process.stdout.write(`
${Nz0()}
`);
      }
      let B = D9();
      u8({
        ...B,
        lastCost: ZC(),
        lastAPIDuration: QN(),
        lastToolDuration: eo0(),
        lastDuration: jB1(),
        lastLinesAdded: Gp(),
        lastLinesRemoved: Yp(),
        lastTotalInputTokens: At0(),
        lastTotalOutputTokens: Bt0(),
        lastTotalCacheCreationInputTokens: Zt0(),
        lastTotalCacheReadInputTokens: Qt0(),
        lastTotalWebSearchRequests: Gt0(),
        lastSessionId: i2()
      });
    };
    process.on("exit", A);
    return () => {
      process.off("exit", A);
    };
  }, []);
}