// mocks CSS files so that Tailwind doesn't mess up Jest
class InfiniteProxy {
  constructor() {
    return new Proxy(this, this);
  }
  get() {
    return new InfiniteProxy();
  }
}

module.exports = new InfiniteProxy();
