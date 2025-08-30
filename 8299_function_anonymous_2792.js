() => {
    let A = V0();
    if (dA.terminal === "Apple_Terminal") {
      return iL.isEnabled() && !A.optionAsMetaKeyInstalled;
    }
    return iL.isEnabled() && !A.shiftEnterKeyBindingInstalled;
  }