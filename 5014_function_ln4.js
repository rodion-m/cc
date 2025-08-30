async function ln4() {
  let A = g2()?.awsAuthRefresh;
  if (!A) {
    return false;
  }
  try {
    x1("Fetching AWS caller identity for AWS auth refresh command");
    await UY0();
    x1("Fetched AWS caller identity, skipping AWS auth refresh command");
    return false;
  } catch {
    x1("Running AWS auth refresh command");
    return new Promise(B => {
      let Q = un4(A);
      Q.stdout.on("data", Z => {
        console.log(Z);
      });
      Q.stderr.on("data", Z => {
        console.error(Z);
      });
      Q.on("close", Z => {
        if (Z === 0) {
          x1("AWS auth refresh completed successfully");
          B(true);
        } else {
          let G = o1.red("Error running awsAuthRefresh (in settings or ~/.claude.json):");
          console.error(G);
          B(false);
        }
      });
    });
  }
}