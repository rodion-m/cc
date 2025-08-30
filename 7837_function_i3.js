function i3() {
  let A = PuB.useContext(WT0);
  if (!A) {
    throw new Error("useWizard must be used within a WizardProvider");
  }
  return A;
}