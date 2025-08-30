async function zS6(A) {
  let B = M1().readFileBytesSync(A);
  try {
    let Q = await Promise.resolve().then(() => Q1(nR1(), 1));
    let G = await (Q.default || Q)(B).resize(400, 400, {
      fit: "inside",
      withoutEnlargement: true
    }).jpeg({
      quality: 20
    }).toBuffer();
    return Sx(G, "jpeg", M1().statSync(A).size);
  } catch (Q) {
    w1(Q);
    let Z = J1B(A).toLowerCase().slice(1);
    return Sx(B, Z === "jpg" ? "jpeg" : Z, M1().statSync(A).size);
  }
}