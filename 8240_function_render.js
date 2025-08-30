render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }