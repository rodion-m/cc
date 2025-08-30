async function QX4() {
  try {
    return await BX4();
  } catch (A) {
    x1("Sonnet-1M access check failed, defaulting to no access");
    return {
      hasAccess: false,
      hasError: true
    };
  }
}