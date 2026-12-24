const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

const User = require('../models/User'); 

const INVALID = { message: 'Incorrect email or password.' };

passport.use(new LocalStrategy({
  usernameField: 'email'
}, async (email, password, done) => {
  try {
    // passport-local also reads the query string, so make sure these are not objects
    if (typeof email !== 'string' || typeof password !== 'string') {
      return done(null, false, INVALID);
    }
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return done(null, false, INVALID);
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    done(null, (await User.findById(id)) || false);
  } catch (err) {
    done(err);
  }
});
