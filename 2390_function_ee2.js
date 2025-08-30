function ee2(A) {
  let B = null;
  let Q = [];
  async function Z() {
    if (!B) {
      B = (async () => {
        let {
          processImage: Y
        } = rP6("./image-processor.node");
        let I = await Y(A);
        for (let W of Q) {
          W(I);
        }
        return I;
      })();
    }
    return B;
  }
  let G = {
    async metadata() {
      return (await Z()).metadata();
    },
    resize(Y, I, W) {
      Q.push(J => {
        J.resize(Y, I, W);
      });
      return G;
    },
    jpeg(Y) {
      Q.push(I => {
        I.jpeg(Y?.quality);
      });
      return G;
    },
    png(Y) {
      Q.push(I => {
        I.png(Y);
      });
      return G;
    },
    webp(Y) {
      Q.push(I => {
        I.webp(Y?.quality);
      });
      return G;
    },
    async toBuffer() {
      return (await Z()).toBuffer();
    }
  };
  return G;
}