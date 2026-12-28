const SESSION_KEY = 'aman-portfolio.admin.session.v1';

export const DEMO_CREDENTIALS = {
  username: 'admin',
  password: 'demo1234'
};

export const isAuthenticated = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'authenticated';
  } catch {
    return false;
  }
};

export const login = (username, password) => {
  if (
    typeof username === 'string' &&
    typeof password === 'string' &&
    username === DEMO_CREDENTIALS.username &&
    password === DEMO_CREDENTIALS.password
  ) {
    try {
      sessionStorage.setItem(SESSION_KEY, 'authenticated');
    } catch {
      return { ok: false, error: 'Could not persist your session. Check browser privacy settings.' };
    }
    return { ok: true };
  }
  return { ok: false, error: 'Invalid username or password.' };
};

export const logout = () => {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
};