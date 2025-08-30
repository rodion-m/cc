async function HS6(A) {
  let B = await A.sharp(A.imageBuffer).resize(400, 400, {
    fit: "inside",
    withoutEnlargement: true
  }).jpeg({
    quality: 20
  }).toBuffer();
  return Sx(B, "jpeg", A.originalSize);
}