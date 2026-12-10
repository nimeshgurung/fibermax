const nativeValue = new Proxy(
  function nativeValue() {
    return undefined;
  },
  {
    get: (_target, key) => (key === 'then' ? undefined : nativeValue),
    apply: () => nativeValue,
    construct: () => ({}),
  },
);

module.exports = nativeValue;
