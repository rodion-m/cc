async function UM(A) {
  let B = F1B;
  for await (let Q of A) {
    B = Q;
  }
  if (B === F1B) {
    throw new Error("No items in generator");
  }
  return B;
}