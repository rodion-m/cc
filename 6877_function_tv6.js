async function tv6(A) {
  let B = A.directoryStructure?.length ?? 0;
  let Q = A.gitStatus?.length ?? 0;
  let Z = A.claudeMd?.length ?? 0;
  let G = B + Q + Z;
  let Y = D9();
  let I = E4();
  setTimeout(() => I.abort(), 1000);
  let W = await aH1(BA(), I.signal, Y.ignorePatterns ?? []);
  J1("tengu_context_size", {
    directory_structure_size: B,
    git_status_size: Q,
    claude_md_size: Z,
    total_context_size: G,
    project_file_count_rounded: W
  });
}