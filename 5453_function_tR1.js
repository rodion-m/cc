async function tR1() {
  let {
    commands: A,
    screenshotPath: B
  } = Wj2();
  try {
    rR1(A.checkImage, {
      stdio: "ignore"
    });
    rR1(A.saveImage, {
      stdio: "ignore"
    });
    let Q = M1().readFileBytesSync(B);
    let {
      buffer: Z
    } = await V71(Q, Q.length, "png");
    let G = Z.toString("base64");
    let Y = Xj2(G);
    rR1(A.deleteFile, {
      stdio: "ignore"
    });
    return {
      base64: G,
      mediaType: Y
    };
  } catch {
    return null;
  }
}