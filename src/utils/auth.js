const USER_KEY = "ai-tools-user";

function getStorage() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch (error) {
    return null;
  }
}

export function getStoredUser() {
  const storage = getStorage();

  if (!storage) {
    return null;
  }

  const rawUser = storage.getItem(USER_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch (error) {
    storage.removeItem(USER_KEY);
    return null;
  }
}

export function signupUser(formData) {
  const storage = getStorage();
  const user = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    company: formData.company.trim(),
  };

  if (storage) {
    storage.setItem(USER_KEY, JSON.stringify(user));
  }

  return user;
}

export function loginUser(formData) {
  const savedUser = getStoredUser();

  if (!savedUser) {
    return {
      ok: false,
      message: "No account found. Please create one first.",
    };
  }

  if (savedUser.email.toLowerCase() !== formData.email.trim().toLowerCase()) {
    return {
      ok: false,
      message: "This email does not match the saved account.",
    };
  }

  return {
    ok: true,
    user: savedUser,
  };
}

export function logoutUser() {
  const storage = getStorage();

  if (storage) {
    storage.removeItem(USER_KEY);
  }
}

export function isLoggedIn() {
  return Boolean(getStoredUser());
}
