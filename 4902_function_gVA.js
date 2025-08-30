function gVA() {
  let A = F91("-credentials");
  return {
    name: "keychain",
    read() {
      try {
        let B = a7(`security find-generic-password -a $USER -w -s "${A}"`);
        if (B) {
          return JSON.parse(B);
        }
      } catch (B) {
        return null;
      }
      return null;
    },
    update(B) {
      try {
        let Z = JSON.stringify(B).replace(/"/g, "\\\"");
        let G = `security add-generic-password -U -a $USER -s "${A}" -w "${Z}"`;
        a7(G);
        return {
          success: true
        };
      } catch (Q) {
        return {
          success: false
        };
      }
    },
    delete() {
      try {
        a7(`security delete-generic-password -a $USER -s "${A}"`);
        return true;
      } catch (B) {
        return false;
      }
    }
  };
}