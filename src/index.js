const connectDatabase = require('./database');

const start = async () => {
  await connectDatabase();
  console.log('DB is connected');

  // The session store reuses the database connection, so load the app afterwards
  const app = require('./server');
  app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
    console.log('Environment:', process.env.NODE_ENV);
  });
};

start().catch(err => {
  console.error(err);
  process.exit(1);
});
