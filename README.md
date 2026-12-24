# Notes App with Node, Mongodb
This is a basic App to manage simple Notes on the web using Javascript Technologies like Nodejs, Mongodb, and so on.
This app can:
- create/read/update/delete Notes
- Allows a user to do log in and save his personal notes

# Environment Variables
This app needs the following environment Variables
* `NOTES_APP_MONGODB_HOST` this is the Mongodb URI string
* `NOTES_APP_MONGODB_DATABASE` Mongodb database name
* `NODE_ENV` node environment
* `PORT` port, normally 8080
* `SESSION_SECRET` long random string that signs the session cookie, required when `NODE_ENV` is `production`. Generate one with `openssl rand -hex 32`
* `TRUST_PROXY` number of reverse proxies in front of the app (for example `1` behind Nginx, Heroku or Render). Leave it unset if there are none

Node.js 20.19 or later is required.

# Modifications
Just simply color and minor changes
Nothing special