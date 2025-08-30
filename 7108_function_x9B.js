async function x9B({
  error: A
}) {
  let B = {
    exitOnCtrlC: false,
    theme: $f6
  };
  await new Promise(Q => {
    let {
      unmount: Z
    } = K5(DF.default.createElement(h7, null, DF.default.createElement(Ef6, {
      filePath: A.filePath,
      errorDescription: A.message,
      onExit: () => {
        Z();
        Q();
        process.exit(1);
      },
      onReset: () => {
        M1().writeFileSync(A.filePath, JSON.stringify(A.defaultConfig, null, 2), {
          flush: false,
          encoding: "utf8"
        });
        Z();
        Q();
        process.exit(0);
      }
    })), B);
  });
}