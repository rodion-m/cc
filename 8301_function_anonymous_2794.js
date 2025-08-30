() => {
    if (!D71()) {
      return false;
    }
    let A = V0();
    return !(dA.terminal === "Apple_Terminal" ? A.optionAsMetaKeyInstalled : A.shiftEnterKeyBindingInstalled);
  }