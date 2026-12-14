const express = require('express');
function createApp(db) {
  const app = express();
  app.use(express.json());
  app.get('/health', (req, res) => { db.prepare('SELECT 1').get(); res.json({status:'ok',database:'sqlite'}); });
  app.get('/api/articles', (req, res) => res.json(db.prepare('SELECT * FROM articles ORDER BY id DESC').all()));
  app.post('/api/articles', (req, res) => {
    const title = req.body && req.body.title, body = req.body && req.body.body, status = req.body && req.body.status || 'draft';
    if (typeof title !== 'string' || !title.trim() || typeof body !== 'string' || !['draft','published'].includes(status)) return res.status(400).json({error:'title, body and valid status required'});
    const result = db.prepare('INSERT INTO articles(title,body,status) VALUES(?,?,?)').run(title.trim(),body,status);
    res.status(201).json(db.prepare('SELECT * FROM articles WHERE id=?').get(result.lastInsertRowid));
  });
  app.get('/api/articles/:id', (req,res) => { const row=db.prepare('SELECT * FROM articles WHERE id=?').get(req.params.id); if(!row)return res.status(404).json({error:'Article not found'}); res.json(row); });
  app.patch('/api/articles/:id', (req,res) => { const old=db.prepare('SELECT * FROM articles WHERE id=?').get(req.params.id); if(!old)return res.status(404).json({error:'Article not found'}); const title=req.body.title||old.title, body=req.body.body||old.body, status=req.body.status||old.status; if(typeof title!=='string'||!title.trim()||typeof body!=='string'||!['draft','published'].includes(status))return res.status(400).json({error:'invalid article'}); db.prepare('UPDATE articles SET title=?,body=?,status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(title.trim(),body,status,req.params.id); res.json(db.prepare('SELECT * FROM articles WHERE id=?').get(req.params.id)); });
  app.delete('/api/articles/:id', (req,res) => { const r=db.prepare('DELETE FROM articles WHERE id=?').run(req.params.id); if(!r.changes)return res.status(404).json({error:'Article not found'}); res.status(204).end(); });
  return app;
}
module.exports={createApp};
