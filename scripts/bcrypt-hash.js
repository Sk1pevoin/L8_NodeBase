const bcrypt = require('bcrypt');
const { performance } = require('perf_hooks');

const SALT_ROUNDS = 10;
const passwords = Array.from({ length: 13 }, (_, i) => `password_${i+1}_${Math.random().toString(36).slice(2,8)}`);

async function hashOne(pw, idx) {
  const t0 = performance.now();
  const hash = await bcrypt.hash(pw, SALT_ROUNDS);
  const t1 = performance.now();
  const timeMs = t1 - t0;
  console.log(`Password #${idx+1} hashed in ${timeMs.toFixed(2)} ms`);
  return { idx: idx+1, timeMs };
}

(async function main() {
  console.log('Hashing', passwords.length, 'passwords with saltRounds=', SALT_ROUNDS);
  // Запускаем параллельно
  const promises = passwords.map((pw, i) => hashOne(pw, i));
  const results = await Promise.all(promises);

  const times = results.map(r => r.timeMs);
  const total = times.reduce((a,b) => a + b, 0);
  const avg = total / times.length;
  console.log('--- Summary ---');
  console.log('Sum of individual times:', total.toFixed(2), 'ms');
  console.log('Average time per hash:', avg.toFixed(2), 'ms');
  console.log('Note: bcrypt is CPU-bound. Parallel hashing with Promise.all schedules hashes concurrently, but actual concurrency depends on CPU cores. You may see times similar across hashes or variable times due to CPU contention.');
})();