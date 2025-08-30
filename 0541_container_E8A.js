class E8A extends D$ {
  constructor(A = 16384) {
    super({
      maxSize: A,
      sizeCalculation: B => B.length + 1
    });
  }
}