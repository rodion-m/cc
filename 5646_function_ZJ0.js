async function ZJ0(A) {
  let B = [];
  if (typeof A === "string" || ArrayBuffer.isView(A) || A instanceof ArrayBuffer) {
    B.push(A);
  } else if (Ty2(A)) {
    B.push(A instanceof Blob ? A : await A.arrayBuffer());
  } else if (QJ0(A)) {
    for await (let Q of A) {
      B.push(...(await ZJ0(Q)));
    }
  } else {
    let Q = A?.constructor?.name;
    throw new Error(`Unexpected data type: ${typeof A}${Q ? `; constructor: ${Q}` : ""}${pQ6(A)}`);
  }
  return B;
}