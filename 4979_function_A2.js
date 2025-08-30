function $A2() {
  let A = FX4();
  let B = null;
  let Q = Rs();
  let Z = PK1();
  if (Q !== undefined && Q !== null) {
    B = Q;
  } else if (Z !== null) {
    B = Z;
  }
  if (B === null || A.some(G => G.value === B)) {
    return A;
  }
  if (wA2(B)) {
    A.push(B === "sonnet" ? JX4 : EA2);
  } else {
    A.push({
      value: B,
      label: B,
      description: "Custom model"
    });
  }
  return A;
}