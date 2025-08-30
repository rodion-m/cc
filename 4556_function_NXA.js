async function NXA(A) {
  let B = M1();
  let Z = B.statSync(A).size;
  if (Z === 0) {
    throw new Error(`PDF file is empty: ${A}`);
  }
  if (Z > qXA) {
    throw new Error(`PDF file size (${PJ(Z)}) exceeds maximum allowed size (${PJ(qXA)}). PDF files must be less than 32MB.`);
  }
  let Y = B.readFileBytesSync(A).toString("base64");
  return {
    type: "pdf",
    file: {
      filePath: A,
      base64: Y,
      originalSize: Z
    }
  };
}