function Tg1(A) {
  return zcB.useMemo(() => {
    let B = A?.find(Q => Q.name === "ide");
    if (!B) {
      return null;
    }
    if (B.type === "connected") {
      return "connected";
    } else {
      return "disconnected";
    }
  }, [A]);
}