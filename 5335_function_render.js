render() {
    return uL.default.createElement(rI0.Provider, {
      value: {
        exit: this.handleExit
      }
    }, uL.default.createElement(ZW0, {
      initialState: this.props.initialTheme
    }, uL.default.createElement(MR1.Provider, {
      value: {
        stdin: this.props.stdin,
        setRawMode: this.handleSetRawMode,
        isRawModeSupported: this.isRawModeSupported(),
        internal_exitOnCtrlC: this.props.exitOnCtrlC,
        internal_eventEmitter: this.internal_eventEmitter,
        internal_resetLineCount: this.props.resetLineCount
      }
    }, uL.default.createElement(oI0.Provider, {
      value: {
        stdout: this.props.stdout,
        write: this.props.writeToStdout
      }
    }, uL.default.createElement(tI0.Provider, {
      value: {
        stderr: this.props.stderr,
        write: this.props.writeToStderr
      }
    }, uL.default.createElement(OR1.Provider, {
      value: {
        activeId: this.state.activeFocusId,
        add: this.addFocusable,
        remove: this.removeFocusable,
        activate: this.activateFocusable,
        deactivate: this.deactivateFocusable,
        enableFocus: this.enableFocus,
        disableFocus: this.disableFocus,
        focusNext: this.focusNext,
        focusPrevious: this.focusPrevious,
        focus: this.focus
      }
    }, this.state.error ? uL.default.createElement(IW0, {
      error: this.state.error
    }) : this.props.children))))));
  }