function BL0() {
  let [A, B] = Tb1.useState(null);
  Tb1.useEffect(() => {
    let Q = true;
    if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) {
      return;
    }
    let Z = async () => {
      if (!Q) {
        return;
      }
      let Y = await $V5();
      if (Q) {
        B(Y);
      }
    };
    Z();
    let G = setInterval(Z, wV5);
    return () => {
      Q = false;
      clearInterval(G);
    };
  }, []);
  return {
    isConnected: A
  };
}