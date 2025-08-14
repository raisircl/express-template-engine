import express from 'express';
import path from 'path';
import {fileURLToPath } from 'url';

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
//console.log(__filename);
//console.log(__dirname);
const app=express();

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { title: 'Home Page', name: 'Rai Singh' });
});

app.listen(3000, () => 
    console.log('Server running at http://localhost:3000')
);

