A => {
    if (A === "" && this.props.exitOnCtrlC) {
      this.handleExit();
    }
    if (A === "" && V06) {
      this.handleSuspend();
    }
    if (A === F06 && this.state.activeFocusId) {
      this.setState({
        activeFocusId: undefined
      });
    }
    if (this.state.isFocusEnabled && this.state.focusables.length > 0) {
      if (A === J06) {
        this.focusNext();
      }
      if (A === X06) {
        this.focusPrevious();
      }
    }
  }