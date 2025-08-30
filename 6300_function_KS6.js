async function KS6(A, B) {
  let Q = await A.sharp(A.imageBuffer).resize(600, 600, {
    fit: "inside",
    withoutEnlargement: true
  }).jpeg({
    quality: B
  }).toBuffer();
  if (Q.length <= A.maxBytes) {
    return Sx(Q, "jpeg", A.originalSize);
  }
  return null;
}