constructor(A, {
    nobrace: B,
    nocase: Q,
    noext: Z,
    noglobstar: G,
    platform: Y = pQ9
  }) {
    this.relative = [];
    this.absolute = [];
    this.relativeChildren = [];
    this.absoluteChildren = [];
    this.platform = Y;
    this.mmopts = {
      dot: true,
      nobrace: B,
      nocase: Q,
      noext: Z,
      noglobstar: G,
      optimizationLevel: 2,
      platform: Y,
      nocomment: true,
      nonegate: true
    };
    for (let I of A) {
      this.add(I);
    }
  }