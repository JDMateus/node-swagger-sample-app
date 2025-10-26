import * as User from '#models/user.model';

export const getById = (req, res) => {
  try {
    const { id } = req.params;
    const user = User.getById(Number(id));

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch user',
      error: error.message,
    });
  }
};

export const getAll = (_req, res) => {
  try {
    const users = User.getAll();
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch users',
      error: error.message,
    });
  }
};

export const create = (req, res) => {
  try {
    const { email } = req.body;
    const user = User.create(email.trim());
    return res.status(201).json(user);
  } catch (error) {
    const message = error.message;
    if (message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ message: 'Email already exists' });
    }
    return res.status(500).json({
      message: 'Failed to create user',
      error: message,
    });
  }
};

export const update = (req, res) => {
  try {
    const { id } = req.params;
    const { email } = req.body;

    const result = User.update(Number(id), email.trim());

    if (result.changes === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ message: 'User updated successfully' });
  } catch (error) {
    const message = error.message;
    if (message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ message: 'Email already exists' });
    }
    return res.status(500).json({
      message: 'Failed to update user',
      error: message,
    });
  }
};

export const remove = (req, res) => {
  try {
    const { id } = req.params;
    const result = User.remove(Number(id));

    if (result.changes === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to delete user',
      error: error.message,
    });
  }
};
