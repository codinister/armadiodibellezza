import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import pool from './dbConnect';
import bcrypt from 'bcryptjs';

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const [result] = await pool.execute(
        `SELECT user_id, username, password FROM users WHERE username = ?`,
        [username],
      );

      if (!result) return done(null, false, { message: 'User not found!' });

      const user = result[0];
      const existingPassword = user?.password;
      const isMatch = await bcrypt.compare(password, existingPassword);

      if (isMatch) return done(null, user);
      else return done(null, false, JSON.stringify({ message: 'Incorrect password!'}));
    } catch (error) {
      return done(error);
    }
  }),
);

passport.serializeUser((user, done) => {
  done(null, user.user_id);
});

passport.deserializeUser(async (user_id, done) => {
  console.log(`deserializable ${user_id}`);
  try {
    const [result] = await pool.execute(
      `SELECT user_id, username, password FROM users WHERE user_id = ?`,
      [user_id],
    );

    const user = result;
    done(null, user);
  } catch (error) {
    done(error);
  }
});
