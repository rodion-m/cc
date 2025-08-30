A => {
    let B = A.some(Z => Z === "-d" || Z === "--delete" || Z.startsWith("-") && Z.includes("d"));
    return h3(A).slice(B ? 1 : 2);
  }