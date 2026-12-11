// Jest setup: adds friendly DOM assertions and a matchMedia mock that jsdom
// does not ship with. Individual tests can replace matchMedia when needed.
import '@testing-library/jest-dom';

if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false;
    },
  });
}

// jsdom does not implement scrollTo; route changes call it on purpose.
if (!window.scrollTo) {
  window.scrollTo = () => {};
}
