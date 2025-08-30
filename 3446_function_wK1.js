async function wK1(A, B) {
  if (!("Buffer" in globalThis)) {
    throw new Error("getStreamAsBuffer() is only supported in Node.js");
  }
  try {
    return So0(await Gi1(A, B));
  } catch (Q) {
    if (Q.bufferedData !== undefined) {
      Q.bufferedData = So0(Q.bufferedData);
    }
    throw Q;
  }
}