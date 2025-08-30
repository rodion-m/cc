() => {
    let A;
    while ((A = this.props.stdin.read()) !== null) {
      this.processInput(A);
    }
  }