class iT0 extends VcB.Component {
  constructor(A) {
    super(A);
    this.state = {
      hasError: false
    };
  }
  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }
  componentDidCatch(A) {
    aM1(A);
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}