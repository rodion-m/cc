async function Qb(A, B) {
  try {
    let Q;
    if (A === undefined) {
      Q = await mN2(0);
    } else if (typeof A === "string") {
      Q = await uN2(A);
    } else {
      Q = A;
    }
    if (!Q) {
      return null;
    }
    Xb1(Q);
    fmB(Q);
    let Z = tT0(Q.messages, B);
    let G = await VE("resume");
    Z.push(...G);
    return {
      messages: Z,
      log: Q
    };
  } catch (Q) {
    w1(Q);
    throw Q;
  }
}