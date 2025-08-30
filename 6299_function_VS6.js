async function VS6(A) {
  let B = await A.sharp(A.imageBuffer).resize(800, 800, {
    fit: "inside",
    withoutEnlargement: true
  }).png({
    compressionLevel: 9,
    palette: true,
    colors: 64
  }).toBuffer();
  if (B.length <= A.maxBytes) {
    return Sx(B, "png", A.originalSize);
  }
  return null;
}