areDiagnosticsEqual(A, B) {
    return A.message === B.message && A.severity === B.severity && A.source === B.source && A.code === B.code && A.range.start.line === B.range.start.line && A.range.start.character === B.range.start.character && A.range.end.line === B.range.end.line && A.range.end.character === B.range.end.character;
  }