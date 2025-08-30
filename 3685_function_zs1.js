async function zs1(A) {
  try {
    let B = await b29(A, "utf8");
    if (!B.trim()) {
      return [];
    }
    return B.split(`
`).filter(Q => Q.trim()).map(Q => {
      try {
        return JSON.parse(Q);
      } catch (Z) {
        w1(new Error(`Error parsing line in ${A}: ${Z}`));
        return null;
      }
    }).filter(Q => Q !== null);
  } catch (B) {
    w1(new Error(`Error opening file ${A}: ${B}`));
    return [];
  }
}