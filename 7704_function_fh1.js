function fh1({
  addMargin: A,
  param: B,
  verbose: Q
}) {
  if (B.text.trim() === XH) {
    return null;
  }
  if (B.text.startsWith("<bash-stdout") || B.text.startsWith("<bash-stderr")) {
    return $X.createElement(QuB, {
      content: B.text,
      verbose: Q
    });
  }
  if (B.text.startsWith("<local-command-stdout") || B.text.startsWith("<local-command-stderr")) {
    return $X.createElement(ZuB, {
      content: B.text
    });
  }
  if (B.text === ge || B.text === aU) {
    return $X.createElement(jA, {
      height: 1
    }, $X.createElement(t01, null));
  }
  if (B.text.includes("<bash-input>")) {
    return $X.createElement(bh1, {
      addMargin: A,
      param: B
    });
  }
  if (B.text.includes("<command-message>")) {
    return $X.createElement(tgB, {
      addMargin: A,
      param: B
    });
  }
  if (B.text.includes("<user-memory-input>")) {
    return $X.createElement(BuB, {
      addMargin: A,
      param: B
    });
  }
  return $X.createElement(egB, {
    addMargin: A,
    param: B
  });
}