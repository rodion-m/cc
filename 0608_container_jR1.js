class jR1 extends uL.PureComponent {
  static displayName = "InternalApp";
  static getDerivedStateFromError(A) {
    return {
      error: A
    };
  }
  state = {
    isFocusEnabled: true,
    activeFocusId: undefined,
    focusables: [],
    error: undefined
  };
  rawModeEnabledCount = 0;
  internal_eventEmitter = new W06();
  keyParseState = DP2;
  incompleteEscapeTimer = null;
  NORMAL_TIMEOUT = 50;
  PASTE_TIMEOUT = 500;
  isRawModeSupported() {
    return this.props.stdin.isTTY;
  }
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
  componentDidMount() {
    k_.hide(this.props.stdout);
  }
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
  componentDidCatch(A) {
    this.handleExit(A);
  }
  handleSetRawMode = A => {
    let {
      stdin: B
    } = this.props;
    if (!this.isRawModeSupported()) {
      if (B === process.stdin) {
        throw new Error(`Raw mode is not supported on the current process.stdin, which Ink uses as input stream by default.
Read about how to prevent this error on https://github.com/vadimdemedes/ink/#israwmodesupported`);
      } else {
        throw new Error(`Raw mode is not supported on the stdin provided to Ink.
Read about how to prevent this error on https://github.com/vadimdemedes/ink/#israwmodesupported`);
      }
    }
    B.setEncoding("utf8");
    if (A) {
      if (this.rawModeEnabledCount === 0) {
        B.ref();
        B.setRawMode(true);
        B.addListener("readable", this.handleReadable);
        this.props.stdout.write("[?2004h");
      }
      this.rawModeEnabledCount++;
      return;
    }
    if (--this.rawModeEnabledCount === 0) {
      this.props.stdout.write("[?2004l");
      B.setRawMode(false);
      B.removeListener("readable", this.handleReadable);
      B.unref();
    }
  };
  flushIncomplete = () => {
    this.incompleteEscapeTimer = null;
    if (!this.keyParseState.incomplete) {
      return;
    }
    this.processInput(null);
  };
  processInput = A => {
    let [B, Q] = CP2(this.keyParseState, A);
    this.keyParseState = Q;
    for (let Z of B) {
      this.handleInput(Z.sequence);
      this.internal_eventEmitter.emit("input", Z);
    }
    if (this.keyParseState.incomplete) {
      if (this.incompleteEscapeTimer) {
        clearTimeout(this.incompleteEscapeTimer);
      }
      this.incompleteEscapeTimer = setTimeout(this.flushIncomplete, this.keyParseState.mode === "IN_PASTE" ? this.PASTE_TIMEOUT : this.NORMAL_TIMEOUT);
    }
  };
  handleReadable = () => {
    let A;
    while ((A = this.props.stdin.read()) !== null) {
      this.processInput(A);
    }
  };
  handleInput = A => {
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
  };
  handleExit = A => {
    if (this.isRawModeSupported()) {
      this.handleSetRawMode(false);
    }
    this.props.onExit(A);
  };
  handleSuspend = () => {
    if (!this.isRawModeSupported()) {
      return;
    }
    let A = this.rawModeEnabledCount;
    while (this.rawModeEnabledCount > 0) {
      this.handleSetRawMode(false);
    }
    k_.show(this.props.stdout);
    this.internal_eventEmitter.emit("suspend");
    let B = () => {
      for (let Q = 0; Q < A; Q++) {
        if (this.isRawModeSupported()) {
          this.handleSetRawMode(true);
        }
      }
      k_.hide(this.props.stdout);
      this.internal_eventEmitter.emit("resume");
      process.removeListener("SIGCONT", B);
    };
    process.on("SIGCONT", B);
    process.kill(process.pid, "SIGSTOP");
  };
  enableFocus = () => {
    this.setState({
      isFocusEnabled: true
    });
  };
  disableFocus = () => {
    this.setState({
      isFocusEnabled: false
    });
  };
  focus = A => {
    this.setState(B => {
      if (!B.focusables.some(Z => Z?.id === A)) {
        return B;
      }
      return {
        activeFocusId: A
      };
    });
  };
  focusNext = () => {
    this.setState(A => {
      let B = A.focusables.find(Z => Z.isActive)?.id;
      return {
        activeFocusId: this.findNextFocusable(A) ?? B
      };
    });
  };
  focusPrevious = () => {
    this.setState(A => {
      let B = A.focusables.findLast(Z => Z.isActive)?.id;
      return {
        activeFocusId: this.findPreviousFocusable(A) ?? B
      };
    });
  };
  addFocusable = (A, {
    autoFocus: B
  }) => {
    this.setState(Q => {
      let Z = Q.activeFocusId;
      if (!Z && B) {
        Z = A;
      }
      return {
        activeFocusId: Z,
        focusables: [...Q.focusables, {
          id: A,
          isActive: true
        }]
      };
    });
  };
  removeFocusable = A => {
    this.setState(B => ({
      activeFocusId: B.activeFocusId === A ? undefined : B.activeFocusId,
      focusables: B.focusables.filter(Q => {
        return Q.id !== A;
      })
    }));
  };
  activateFocusable = A => {
    this.setState(B => ({
      focusables: B.focusables.map(Q => {
        if (Q.id !== A) {
          return Q;
        }
        return {
          id: A,
          isActive: true
        };
      })
    }));
  };
  deactivateFocusable = A => {
    this.setState(B => ({
      activeFocusId: B.activeFocusId === A ? undefined : B.activeFocusId,
      focusables: B.focusables.map(Q => {
        if (Q.id !== A) {
          return Q;
        }
        return {
          id: A,
          isActive: false
        };
      })
    }));
  };
  findNextFocusable = A => {
    let B = A.focusables.findIndex(Q => {
      return Q.id === A.activeFocusId;
    });
    for (let Q = B + 1; Q < A.focusables.length; Q++) {
      let Z = A.focusables[Q];
      if (Z?.isActive) {
        return Z.id;
      }
    }
    return;
  };
  findPreviousFocusable = A => {
    let B = A.focusables.findIndex(Q => {
      return Q.id === A.activeFocusId;
    });
    for (let Q = B - 1; Q >= 0; Q--) {
      let Z = A.focusables[Q];
      if (Z?.isActive) {
        return Z.id;
      }
    }
    return;
  };
}