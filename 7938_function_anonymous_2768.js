async () => {
  let A = await euB();
  let B = await BW1();
  return [...A, ...B, ...zmB()].filter(Q => Q.isEnabled());
}