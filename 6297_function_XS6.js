async function XS6(A) {
  let B = [1, 0.75, 0.5, 0.25];
  for (let Q of B) {
    let Z = Math.round((A.metadata.width || 2000) * Q);
    let G = Math.round((A.metadata.height || 2000) * Q);
    let Y = A.sharp(A.imageBuffer).resize(Z, G, {
      fit: "inside",
      withoutEnlargement: true
    });
    Y = FS6(Y, A.format);
    let I = await Y.toBuffer();
    if (I.length <= A.maxBytes) {
      return Sx(I, A.format === "jpg" ? "jpeg" : A.format, A.originalSize);
    }
  }
  return null;
}