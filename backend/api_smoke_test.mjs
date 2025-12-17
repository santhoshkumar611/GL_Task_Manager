const base = 'http://127.0.0.1:5000';

async function waitForServer(attempts = 8, delayMs = 500) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(`${base}/health`);
      if (res.ok) return true;
    } catch (e) {
      // ignore
    }
    await new Promise(r => setTimeout(r, delayMs));
  }
  throw new Error('Server did not respond on /health');
}

(async () => {
  try {
    console.log('Waiting for server...');
    await waitForServer();
    console.log('Server is up. Running tests...');

    // GET /api/tasks
    let res = await fetch(`${base}/api/tasks`);
    console.log('GET /api/tasks', res.status);
    let body = await res.text();
    console.log('BODY:', body);

    // POST /api/tasks
    const newTask = { title: 'Smoke Task', description: 'From smoke test', status: 'OPEN', priority: 'LOW' };
    res = await fetch(`${base}/api/tasks`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(newTask) });
    console.log('POST /api/tasks', res.status);
    body = await res.text();
    console.log('POST BODY:', body);
    let parsed = null;
    try { parsed = JSON.parse(body); } catch (e) {}
    const id = parsed && parsed.id ? parsed.id : null;

    if (!id) {
      console.warn('No id returned from POST; aborting rest of tests');
      process.exit(1);
    }

    // GET by id
    res = await fetch(`${base}/api/tasks/${id}`);
    console.log(`GET /api/tasks/${id}`, res.status);
    body = await res.text();
    console.log('GET BY ID BODY:', body);

    // PUT update
    const updates = { title: 'Updated Smoke Task' };
    res = await fetch(`${base}/api/tasks/${id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(updates) });
    console.log(`PUT /api/tasks/${id}`, res.status);
    body = await res.text();
    console.log('PUT BODY:', body);

    // GET confirm
    res = await fetch(`${base}/api/tasks/${id}`);
    console.log(`GET /api/tasks/${id} after update`, res.status);
    body = await res.text();
    console.log('GET AFTER UPDATE BODY:', body);

    // DELETE
    res = await fetch(`${base}/api/tasks/${id}`, { method: 'DELETE' });
    console.log(`DELETE /api/tasks/${id}`, res.status);
    body = await res.text();
    console.log('DELETE BODY:', body);

    // Final GET list
    res = await fetch(`${base}/api/tasks`);
    console.log('Final GET /api/tasks', res.status);
    body = await res.text();
    console.log('FINAL BODY:', body);

    console.log('Smoke tests completed');
    process.exit(0);
  } catch (err) {
    console.error('Smoke test error:', err);
    process.exit(2);
  }
})();
