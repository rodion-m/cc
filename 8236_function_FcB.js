function FcB({
  isUpdating: A,
  onChangeIsUpdating: B,
  onAutoUpdaterResult: Q,
  autoUpdaterResult: Z,
  showSuccessMessage: G,
  verbose: Y
}) {
  let [I, W] = ld.useState(null);
  ld.useEffect(() => {
    let X = Cm();
    let F = X === "native";
    x1(`AutoUpdaterWrapper: Installation type: ${X}, using native: ${F}`);
    W(F);
  }, [W]);
  if (I === null) {
    return null;
  }
  return ld.createElement(I ? XcB : JcB, {
    verbose: Y,
    onAutoUpdaterResult: Q,
    autoUpdaterResult: Z,
    isUpdating: A,
    onChangeIsUpdating: B,
    showSuccessMessage: G
  });
}