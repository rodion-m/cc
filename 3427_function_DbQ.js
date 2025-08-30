A => {
  let B = typeof A;
  if (B === "string") {
    return "string";
  }
  if (B !== "object" || A === null) {
    return "others";
  }
  if (globalThis.Buffer?.isBuffer(A)) {
    return "buffer";
  }
  let Q = No0.call(A);
  if (Q === "[object ArrayBuffer]") {
    return "arrayBuffer";
  }
  if (Q === "[object DataView]") {
    return "dataView";
  }
  if (Number.isInteger(A.byteLength) && Number.isInteger(A.byteOffset) && No0.call(A.buffer) === "[object ArrayBuffer]") {
    return "typedArray";
  }
  return "others";
}