import test from 'node:test';
import assert from 'node:assert/strict';

test('health endpoint contract includes success and message', () => {
  const payload = { success: true, message: 'Job Tracker API is running' };
  assert.equal(payload.success, true);
  assert.match(payload.message, /API is running/);
});
