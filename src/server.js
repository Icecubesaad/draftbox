const Database=require('better-sqlite3');
const path=require('node:path'),fs=require('node:fs');
const {createApp}=require('./app');
const file=process.env.SQLITE_PATH||'./data/draftbox.db';
fs.mkdirSync(path.dirname(path.resolve(file)),{recursive:true});
const db=new Database(file);db.pragma('journal_mode = WAL');
db.exec("CREATE TABLE IF NOT EXISTS articles(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,body TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN ('draft','published')),created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP)");
createApp(db).listen(Number(process.env.PORT||4200),'0.0.0.0',()=>console.log('DraftBox ready'));
