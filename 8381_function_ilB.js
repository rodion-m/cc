async function ilB() {
  let A = RP5(BA());
  let B = TP5(A);
  for (let Q of B) {
    try {
      if (jP5(Q)) {
        break;
      }
      if (!pF(qP5(Q, ".jsonl"))) {
        continue;
      }
      let {
        messages: Y,
        summaries: I
      } = await No1(Q);
      let W = SP5(Y);
      for (let J of W) {
        if (I.has(J.uuid)) {
          continue;
        }
        let X = PP5(J, Y);
        if (X.length === 0) {
          continue;
        }
        try {
          let F = await OP5(X);
          if (F) {
            await NVA(J.uuid, F);
          }
        } catch (F) {
          w1(F instanceof Error ? F : new Error(String(F)));
        }
      }
    } catch (Z) {
      w1(Z instanceof Error ? Z : new Error(String(Z)));
    }
  }
}