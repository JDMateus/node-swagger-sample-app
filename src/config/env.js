export const config = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT || 3000),
  DB_PATH: process.env.DB_PATH || './data/database.sqlite',
};
