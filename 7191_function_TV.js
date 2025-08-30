async function TV(A, B) {
  let Q = Date.now();
  try {
    let Z = await B();
    let G = Date.now() - Q;
    if (Math.random() < 0.05) {
      J1("tengu_attachment_compute_duration", {
        label: A,
        duration_ms: G
      });
    }
    return Z;
  } catch (Z) {
    let G = Date.now() - Q;
    if (Math.random() < 0.05) {
      J1("tengu_attachment_compute_duration", {
        label: A,
        duration_ms: G,
        error: true
      });
    }
    w1(Z);
    ap(`Attachment error in ${A}`, Z);
    return [];
  }
}