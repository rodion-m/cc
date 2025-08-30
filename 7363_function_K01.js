async function K01(A) {
  let B = await vyB();
  SD5(`${B} "${A}"`, {
    stdio: "inherit"
  });
}