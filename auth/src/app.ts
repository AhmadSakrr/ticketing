import express from 'express';
import 'express-async-errors';
import { json } from 'body-parser';
import cookieSession from 'cookie-session';

import { currentUserRouter } from './routes/current-user';
import { signinRouter } from './routes/signin';
import { signoutRouter } from './routes/signout';
import { signupRouter } from './routes/signup';
import { errorHandler, NotFoundError } from '@asktickets/common';

const app = express();
app.set('trust proxy', true); // Trust the first proxy in front of the app (useful when deploying behind a reverse proxy)
app.use(json());
app.use(cookieSession({
  signed: false, // Disable encryption for the cookie
  secure: process.env.NODE_ENV !== 'test', // Only send cookies over HTTPS in non-test environments
})
);

app.use(currentUserRouter);
app.use(signinRouter);
app.use(signoutRouter);
app.use(signupRouter);

app.all('*', async (req, res) => { // Catch all route for any undefined routes and throw a NotFoundError, 'all' used for bothe GET and POST requests 
  throw new NotFoundError();
});

app.use(errorHandler);

export { app };