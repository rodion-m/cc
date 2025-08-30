static getInstance() {
    if (!jw.instance) {
      jw.instance = new jw();
    }
    return jw.instance;
  }