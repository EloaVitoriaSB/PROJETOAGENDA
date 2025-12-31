require('dotenv').config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');

const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
const csfr = require('csrf');

const routes = require('./routes');
const { 
    middlewareGlobal,
     checkCsrfError, csrfMiddleware 
    } = require('./src/middlewares/middlewares.js');


mongoose.connect(process.env.CONNECTIONSTRING)
    .then(() => {
        console.log('Mongo conectado');
        app.emit('db_connected');
    })
    .catch(err => console.log(err));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.resolve(__dirname, 'public')));

const sessionOptions = session({
    secret: 'da pra por o que quiser contanto que só voce saiba',
    store: MongoStore.create({
        mongoUrl: process.env.CONNECTIONSTRING}),
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true
    }
});

app.use(sessionOptions);
app.use(flash());

app.set('views', path.resolve(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

app.use(csfr());

// middlewares
app.use(middlewareGlobal);
app.use(checkCsrfError);
app.use(csrfMiddleware);
app.use(routes);

app.on('db_connected', () => {
    app.listen(3000, () => {
        console.log('servidor executando na porta 3000');
    });
});



