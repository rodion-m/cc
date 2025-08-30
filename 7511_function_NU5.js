async function NU5(A = "stable", B, Q) {
  try {
    return (await GB.get(`${B}/${A}`, {
      timeout: 30000,
      responseType: "text",
      ...Q
    })).data.trim();
  } catch (Z) {
    throw new Error(`Failed to fetch version from ${A}: ${Z}`);
  }
}