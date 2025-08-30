function Xj2(A) {
  try {
    let B = Buffer.from(A, "base64");
    if (B.length < 4) {
      return "image/png";
    }
    if (B[0] === 137 && B[1] === 80 && B[2] === 78 && B[3] === 71) {
      return "image/png";
    }
    if (B[0] === 255 && B[1] === 216 && B[2] === 255) {
      return "image/jpeg";
    }
    if (B[0] === 71 && B[1] === 73 && B[2] === 70) {
      return "image/gif";
    }
    if (B[0] === 82 && B[1] === 73 && B[2] === 70 && B[3] === 70) {
      if (B.length >= 12 && B[8] === 87 && B[9] === 69 && B[10] === 66 && B[11] === 80) {
        return "image/webp";
      }
    }
    return "image/png";
  } catch {
    return "image/png";
  }
}