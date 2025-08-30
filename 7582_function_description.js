async description(A) {
    let {
      url: B
    } = A;
    try {
      return `Claude wants to fetch content from ${new URL(B).hostname}`;
    } catch {
      return "Claude wants to fetch content from this URL";
    }
  }