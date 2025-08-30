function QmB() {
  let [A] = PE.useState(() => {
    let B = V0();
    let Q = B.subscriptionNoticeCount ?? 0;
    let Z = B.hasAvailableSubscription;
    if (Q >= 3) {
      return false;
    }
    return Z ?? false;
  });
  PE.useEffect(() => {
    oL5().then(B => {
      let Q = V0();
      let Z = Q.subscriptionNoticeCount ?? 0;
      if (B) {
        Z += 1;
      }
      if (Q.subscriptionNoticeCount !== Z || Q.hasAvailableSubscription !== B) {
        PA({
          ...Q,
          subscriptionNoticeCount: Z,
          hasAvailableSubscription: B
        });
      }
    });
  }, [A]);
  return A;
}