constructor(A) {
    this.defaults = A;
    this.interceptors = {
      request: new wm1(),
      response: new wm1()
    };
  }