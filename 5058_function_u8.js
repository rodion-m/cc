function u8(A) {
  let B = AD1();
  try {
    PN2(NJ(), nK, Q => ({
      ...Q,
      projects: {
        ...Q.projects,
        [B]: A
      }
    }));
  } catch (Q) {
    zA(`Failed to save config with lock: ${Q}`);
    let Z = D_(NJ(), nK);
    TN2(NJ(), {
      ...Z,
      projects: {
        ...Z.projects,
        [B]: A
      }
    }, nK);
  }
}