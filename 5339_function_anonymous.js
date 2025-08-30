A => {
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
  }