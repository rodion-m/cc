async function wT5(A) {
  return (await Promise.all(A.map(async Q => {
    let Z = await Q.isRelevant();
    return {
      tip: Q,
      isRelevant: Z
    };
  }))).filter(Q => Q.isRelevant).map(Q => Q.tip);
}