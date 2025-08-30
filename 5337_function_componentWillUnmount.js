componentWillUnmount() {
    k_.show(this.props.stdout);
    if (this.incompleteEscapeTimer) {
      clearTimeout(this.incompleteEscapeTimer);
      this.incompleteEscapeTimer = null;
    }
    if (this.isRawModeSupported()) {
      this.handleSetRawMode(false);
    }
  }