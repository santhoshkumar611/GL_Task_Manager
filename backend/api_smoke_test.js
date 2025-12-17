const http = require('http');

function doGet() {
  const opts = { hostname: '127.0.0.1', port: 5000, path: '/api/tasks', method: 'GET' };
  const req = http.request(opts, (res) => {
    console.log('GET status', res.statusCode);
    let body='';
    res.on('data', (c)=>body+=c);
    res.on('end', ()=>{ console.log('GET body', body); doPost(); });
  });
  req.on('error', (e)=>{ console.error('GET error', e.message); });
  req.end();
}

function doPost(){
  const data = JSON.stringify({ title: 'Smoke Task', description: 'Created by smoke test', status: 'OPEN', priority: 'LOW' });
  const opts = { hostname: '127.0.0.1', port: 5000, path: '/api/tasks', method: 'POST', headers: { 'Content-Type':'application/json', 'Content-Length': Buffer.byteLength(data) } };
  const req = http.request(opts, (res)=>{
    console.log('POST status', res.statusCode);
    let body=''; res.on('data', c=>body+=c); res.on('end', ()=>{ console.log('POST body', body); doGetAfterPost(); });
  });
  req.on('error', e=>console.error('POST error', e.message));
  req.write(data); req.end();
}

function doGetAfterPost(){
  const opts = { hostname: '127.0.0.1', port: 5000, path: '/api/tasks', method: 'GET' };
  const req = http.request(opts, (res) => {
    console.log('GET2 status', res.statusCode);
    let body='';
    res.on('data', (c)=>body+=c);
    res.on('end', ()=>{ console.log('GET2 body', body); });
  });
  req.on('error', (e)=>{ console.error('GET2 error', e.message); });
  req.end();
}

// Start
setTimeout(doGet, 500);