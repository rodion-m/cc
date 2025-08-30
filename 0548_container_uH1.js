class uH1 extends LQ1 {
  constructor(A = process.cwd(), B = {}) {
    let {
      nocase: Q = true
    } = B;
    super(A, {
      ...B,
      nocase: Q
    });
  }
}