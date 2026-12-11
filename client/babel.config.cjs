// Babel config for Jest only. The client is an ES module project, so this file
// uses .cjs; the automatic JSX runtime means components never import React.
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
};
