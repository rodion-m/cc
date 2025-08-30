function BdB({
  suggestions: A = []
}) {
  let B = [{
    label: "Yes",
    value: "yes"
  }];
  if (A.length > 0) {
    let Q = $O5(A);
    if (Q) {
      B.push({
        label: Q,
        value: "yes-apply-suggestions"
      });
    }
  }
  B.push({
    label: `No, and tell Claude what to do differently (${o1.bold.dim("esc")})`,
    value: "no"
  });
  return B;
}