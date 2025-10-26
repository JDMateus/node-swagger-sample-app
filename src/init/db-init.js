import { createUsersTable } from '#models/user.model';

export const initDB = () => {
  createUsersTable();
};
