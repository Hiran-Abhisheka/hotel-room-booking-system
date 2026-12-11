// Unit test for the seed CLI's missing-variable guard.
const path = require('path');
const { spawnSync } = require('child_process');

const serviceRoot = path.resolve(__dirname, '../..');

describe('seed admin CLI', () => {
  it('N6: exits 1 with a clear message when seed variables are missing', () => {
    const result = spawnSync(process.execPath, ['scripts/seedAdmin.js'], {
      cwd: serviceRoot,
      env: {
        ...process.env,
        SEED_ADMIN_NAME: '',
        SEED_ADMIN_EMAIL: '',
        SEED_ADMIN_PASSWORD: '',
        MONGO_URI: 'mongodb://127.0.0.1:1/never-connected',
      },
      encoding: 'utf8',
    });

    const output = `${result.stdout}\n${result.stderr}`;

    expect(result.status).toBe(1);
    expect(output).toContain('SEED_ADMIN_NAME');
    expect(output).toContain('SEED_ADMIN_EMAIL');
    expect(output).toContain('SEED_ADMIN_PASSWORD');
    expect(output).not.toMatch(/\$2[aby]\$/);
  });
});
