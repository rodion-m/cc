function vO5(A) {
  try {
    let B = AW.inputSchema.safeParse(A);
    if (!B.success) {
      return `input:${A.toString()}`;
    }
    let {
      url: Q
    } = B.data;
    return `domain:${new URL(Q).hostname}`;
  } catch {
    return `input:${A.toString()}`;
  }
}