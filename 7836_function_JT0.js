function JT0({
  steps: A,
  initialData: B = {},
  onComplete: Q,
  onCancel: Z,
  children: G,
  title: Y,
  showStepCounter: I = true
}) {
  let [W, J] = $I.useState(0);
  let [X, F] = $I.useState(B);
  let [V, K] = $I.useState(false);
  let [H, z] = $I.useState([]);
  I2();
  $I.useEffect(() => {
    if (V) {
      z([]);
      Q(X);
    }
  }, [V, X, Q]);
  let D = $I.useCallback(() => {
    if (W < A.length - 1) {
      if (H.length > 0) {
        z(P => [...P, W]);
      }
      J(P => P + 1);
    } else {
      K(true);
    }
  }, [W, A.length, H]);
  let C = $I.useCallback(() => {
    if (H.length > 0) {
      let P = H[H.length - 1];
      if (P !== undefined) {
        z(_ => _.slice(0, -1));
        J(P);
      }
    } else if (W > 0) {
      J(P => P - 1);
    } else if (Z) {
      Z();
    }
  }, [W, H, Z]);
  let w = $I.useCallback(P => {
    if (P >= 0 && P < A.length) {
      z(_ => [..._, W]);
      J(P);
    }
  }, [W, A.length]);
  let L = $I.useCallback(() => {
    z([]);
    if (Z) {
      Z();
    }
  }, [Z]);
  let N = $I.useCallback(P => {
    F(_ => ({
      ..._,
      ...P
    }));
  }, []);
  let T = $I.useMemo(() => ({
    currentStepIndex: W,
    totalSteps: A.length,
    wizardData: X,
    setWizardData: F,
    updateWizardData: N,
    goNext: D,
    goBack: C,
    goToStep: w,
    cancel: L,
    title: Y,
    showStepCounter: I
  }), [W, A.length, X, N, D, C, w, L, Y, I]);
  let M = A[W];
  if (!M || V) {
    return null;
  }
  return $I.default.createElement(WT0.Provider, {
    value: T
  }, G || $I.default.createElement(M, null));
}