function DQB(A) {
  let [B] = GC0(A);
  J1("tengu_sysprompt_block", {
    snippet: B?.slice(0, 20),
    length: B?.length ?? 0,
    hash: B ? ov6("sha256").update(B).digest("hex") : ""
  });
}