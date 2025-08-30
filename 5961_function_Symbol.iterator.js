[Symbol.iterator]() {
    return {
      next: p0(() => {
        if (t1._ts_lookahead_iterator_next(this[0])) {
          return {
            done: false,
            value: this.currentType
          };
        }
        return {
          done: true,
          value: ""
        };
      }, "next")
    };
  }