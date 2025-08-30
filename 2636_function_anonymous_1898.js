(mDB, Q$0) => {
  Q$0.exports = m25;
  function m25(moduleName) {
    try {
      var mod = eval("quire".replace(/^/, "re"))(moduleName);
      if (mod && (mod.length || Object.keys(mod).length)) {
        return mod;
      }
    } catch (A) {}
    return null;
  }
}