function pQB(A, B = Vm()) {
  return GC0(A).map(Q => ({
    type: "text",
    text: Q,
    ...(B ? {
      cache_control: {
        type: "ephemeral"
      }
    } : {})
  }));
}