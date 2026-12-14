const {test}=require('node:test');
const assert=require('node:assert/strict');
const Database=require('better-sqlite3'),request=require('supertest');
const {createApp}=require('../src/app');
test('SQLite article CRUD and validation',async()=>{
 const db=new Database(':memory:');db.exec("CREATE TABLE articles(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT,body TEXT,status TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP)");const api=request(createApp(db));
 assert.equal((await api.get('/health')).body.database,'sqlite');assert.equal((await api.post('/api/articles').send({title:' ',body:'x'})).status,400);
 const article=(await api.post('/api/articles').send({title:'Launch note',body:'Synthetic copy'})).body;
 assert.equal((await api.get('/api/articles/'+article.id)).body.title,'Launch note');
 assert.equal((await api.patch('/api/articles/'+article.id).send({status:'published'})).body.status,'published');
 assert.equal((await api.get('/api/articles')).body.length,1);assert.equal((await api.delete('/api/articles/'+article.id)).status,204);assert.equal((await api.get('/api/articles/'+article.id)).status,404);db.close();
});
