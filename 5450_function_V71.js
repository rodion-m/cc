async function V71(A, B, Q) {
  try {
    let Z = await Promise.resolve().then(() => Q1(nR1(), 1));
    let Y = (Z.default || Z)(A);
    let I = await Y.metadata();
    if (!I.width || !I.height) {
      if (B > SW0) {
        return {
          buffer: await Y.jpeg({
            quality: 80
          }).toBuffer(),
          mediaType: "jpeg"
        };
      }
    }
    let W = I.width || 0;
    let J = I.height || 0;
    let X = I.format ?? Q;
    let F = X === "jpg" ? "jpeg" : X;
    if (B <= SW0 && W <= aR1 && J <= sR1) {
      return {
        buffer: A,
        mediaType: F
      };
    }
    if (W > aR1) {
      J = Math.round(J * aR1 / W);
      W = aR1;
    }
    if (J > sR1) {
      W = Math.round(W * sR1 / J);
      J = sR1;
    }
    let V = await Y.resize(W, J, {
      fit: "inside",
      withoutEnlargement: true
    }).toBuffer();
    if (V.length > SW0) {
      return {
        buffer: await Y.jpeg({
          quality: 80
        }).toBuffer(),
        mediaType: "jpeg"
      };
    }
    return {
      buffer: V,
      mediaType: F
    };
  } catch (Z) {
    w1(Z);
    return {
      buffer: A,
      mediaType: Q === "jpg" ? "jpeg" : Q
    };
  }
}