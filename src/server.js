const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const crypto = require('crypto');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const passport = require('passport');
const flash = require('./middlewares/flash');
const csrf = require('./middlewares/csrf');

const { NODE_ENV, SESSION_SECRET, TRUST_PROXY } = process.env;
if (!SESSION_SECRET) {
  if (NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET is required in production');
  }
  console.warn('SESSION_SECRET is not set: sessions will be lost on restart');
}

// Initializations
const app = express();
require('./config/passport');

// settings
app.disable('x-powered-by');
if (TRUST_PROXY) {
  // Number of reverse proxies in front of the app
  app.set('trust proxy', Number(TRUST_PROXY));
}
app.set('port', process.env.PORT || 8080);
app.set('views', path.join(__dirname, 'views'));
app.engine('.hbs', engine({
  defaultLayout: 'main',
  layoutsDir: path.join(app.get('views'), 'layouts'),
  partialsDir: path.join(app.get('views'), 'partials'),
  extname: '.hbs'
}));
app.set('view engine', '.hbs');

// middlewares
app.use(csrf);
app.use(express.urlencoded({extended: false}));
app.use(methodOverride('_method'));
app.use(session({
  secret: SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ client: mongoose.connection.getClient() }),
  // 'auto' marks the cookie as secure when the request arrives over HTTPS
  cookie: { httpOnly: true, sameSite: 'lax', secure: 'auto' }
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(flash);

// Global Variables
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.error = req.flash('error');
  res.locals.user = req.user ? { name: req.user.name } : null;
  next();
});

// routes
app.use(require('./routes/index.routes'));
app.use(require('./routes/users.routes'));
app.use(require('./routes/notes.routes'));

// static files
app.use(express.static(path.join(__dirname, 'public')));

// errors
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
  }
  res.status(status).send(status >= 500 ? 'Internal Server Error' : 'Bad Request');
});

module.exports = app;