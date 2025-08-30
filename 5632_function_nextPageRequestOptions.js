nextPageRequestOptions() {
    if (this.options.query?.before_id) {
      let B = this.first_id;
      if (!B) {
        return null;
      }
      return {
        ...this.options,
        query: {
          ...sW0(this.options.query),
          before_id: B
        }
      };
    }
    let A = this.last_id;
    if (!A) {
      return null;
    }
    return {
      ...this.options,
      query: {
        ...sW0(this.options.query),
        after_id: A
      }
    };
  }