/********************************************************************************
*  WEB422 – Assignment 02 
*
*  I declare that this assignment is my own work in accordance with Seneca's 
*  Academic Integrity Policy: 
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html 
*
*  Name: ______________________ Student ID: ______________ Date: ______________ 
********************************************************************************/

const { createServer } = require('http');
const next = require('next');
const app = next({ dev: process.env.NODE_ENV !== 'production' });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(3000, () => {
    console.log('> Ready on http://localhost:3000');
  });
});
