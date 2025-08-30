async function aTB() {
  try {
    return await FX5();
  } catch (A) {
    x1("Metrics check failed, defaulting to disabled");
    return {
      enabled: false,
      hasError: true
    };
  }
}