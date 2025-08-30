Y => {
    let I = Y.next().then(({
      done: W,
      value: J
    }) => ({
      done: W,
      value: J,
      generator: Y,
      promise: I
    }));
    return I;
  }