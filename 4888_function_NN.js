function NN(A, B, Q = {
  encoding: "utf-8"
}) {
  let Z = M1();
  let G = A;
  if (Z.existsSync(A)) {
    try {
      let I = Z.readlinkSync(A);
      G = J91(I) ? I : X91(Po1(A), I);
      x1(`Writing through symlink: ${A} -> ${G}`);
    } catch (I) {
      G = A;
    }
  }
  let Y = `${G}.tmp.${process.pid}.${Date.now()}`;
  try {
    x1(`Writing to temp file: ${Y}`);
    let I;
    if (Z.existsSync(G)) {
      I = Z.statSync(G).mode;
      x1(`Preserving file permissions: ${I.toString(8)}`);
    }
    Z.writeFileSync(Y, B, {
      encoding: Q.encoding,
      flush: true
    });
    x1(`Temp file written successfully, size: ${B.length} bytes`);
    if (I !== undefined) {
      Z.chmodSync(Y, I);
      x1("Applied original permissions to temp file");
    }
    x1(`Renaming ${Y} to ${G}`);
    Z.renameSync(Y, G);
    x1(`File ${G} written atomically`);
  } catch (I) {
    zA(`Failed to write file atomically: ${I}`);
    w1(I);
    J1("tengu_atomic_write_error", {});
    try {
      if (Z.existsSync(Y)) {
        x1(`Cleaning up temp file: ${Y}`);
        Z.unlinkSync(Y);
      }
    } catch (W) {
      zA(`Failed to clean up temp file: ${W}`);
    }
    x1(`Falling back to non-atomic write for ${G}`);
    try {
      Z.writeFileSync(G, B, {
        encoding: Q.encoding,
        flush: true
      });
      x1(`File ${G} written successfully with non-atomic fallback`);
    } catch (W) {
      zA(`Non-atomic write also failed: ${W}`);
      throw W;
    }
  }
}