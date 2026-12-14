// Jest configuration for the client. Tests run in jsdom, use babel-jest for JSX
// and swap the real Vite config module for the stub below.
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  moduleNameMapper: {
    // Only our own relative config module (imported with its .js extension) is
    // replaced. Package internals use "../config" without .js, so they are safe.
    '^(?:\\.\\./)+config\\.js$': '<rootDir>/tests/__mocks__/config.js',
    // Plain CSS imports have no meaning under jsdom.
    '\\.css$': '<rootDir>/tests/__mocks__/styleMock.js',
  },
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx'],
};
