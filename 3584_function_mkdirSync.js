mkdirSync(A) {
    if (!O9.existsSync(A)) {
      O9.mkdirSync(A, {
        recursive: true
      });
    }
  }