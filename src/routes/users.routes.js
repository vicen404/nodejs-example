const router = require("express").Router();

const {
  renderSignUpForm,
  singup,
  renderSigninForm,
  signin,
  logout
} = require("../controllers/users.controller");

const { signinLimiter, signupLimiter } = require("../middlewares/limiter");

// Routes
router.get("/users/signup", renderSignUpForm);

router.post("/users/signup", signupLimiter, singup);

router.get("/users/signin", renderSigninForm);

router.post("/users/signin", signinLimiter, signin);

router.post("/users/logout", logout);

module.exports = router;
