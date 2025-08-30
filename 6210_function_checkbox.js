checkbox({
    checked: A
  }) {
    return "<input " + (A ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
  }