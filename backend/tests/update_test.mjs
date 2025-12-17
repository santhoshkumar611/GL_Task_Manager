const base = 'http://127.0.0.1:5000';

(async () => {
  try {
    let r = await fetch(`${base}/api/tasks/1`);
    console.log('BEFORE:', await r.json());

    const payload = { status: 'IN_PROGRESS', start_date: '2025-12-17', end_date: '2025-12-20', description: 'Changed by test' };
    r = await fetch(`${base}/api/tasks/1`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
    console.log('PUT status', r.status);
    console.log('PUT body', await r.json());

    r = await fetch(`${base}/api/tasks/1`);
    console.log('AFTER:', await r.json());
  } catch (e) {
    console.error('Test error', e);
    process.exit(1);
  }
})();