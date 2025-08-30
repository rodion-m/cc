function DPB(A, B) {
  try {
    if (M1().existsSync(A)) {
      if (!M1().statSync(A).isFile()) {
        return null;
      }
      let Z = M1().readFileSync(A, {
        encoding: "utf-8"
      });
      return {
        path: A,
        type: B,
        content: Z
      };
    }
  } catch (Q) {
    if (Q instanceof Error && Q.message.includes("EACCES")) {
      J1("tengu_claude_md_permission_error", {
        is_access_error: 1,
        has_home_dir: A.includes(iB()) ? 1 : 0
      });
    }
  }
  return null;
}