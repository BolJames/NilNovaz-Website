const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
const LOCAL_USERS_KEY = "nilnovaz-local-auth-users";
const LOCAL_SESSION_KEY = "nilnovaz-auth-user";
const PASSWORD_HASH_ITERATIONS = 600_000;

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || "Authentication request failed.");
  return payload;
};

const readLocalUsers = () => {
  const saved = localStorage.getItem(LOCAL_USERS_KEY);
  if (!saved) return [];

  try {
    const users = JSON.parse(saved);
    if (!Array.isArray(users)) throw new Error("Invalid local account data.");
    return users;
  } catch {
    throw new Error("Local account data is unreadable. Clear browser storage and try again.");
  }
};

const hashPassword = async (password, salt) => {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Browser encryption is unavailable. Use HTTPS or localhost to manage accounts.");
  }

  const passwordKey = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: PASSWORD_HASH_ITERATIONS,
      hash: "SHA-256",
    },
    passwordKey,
    256
  );
  return Array.from(new Uint8Array(derivedBits), (byte) => byte.toString(16).padStart(2, "0")).join("");
};

const createSalt = () => {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  return salt;
};

const encodeSalt = (salt) => Array.from(salt, (byte) => byte.toString(16).padStart(2, "0")).join("");
const decodeSalt = (value) => new Uint8Array(value.match(/.{2}/g).map((byte) => parseInt(byte, 16)));

const localUser = ({ id, fullName, email, role }) => ({ id, fullName, email, role });

const loginLocally = async ({ email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const user = readLocalUsers().find((account) => account.email === normalizedEmail);

  if (!user || (await hashPassword(password || "", decodeSalt(user.salt))) !== user.passwordHash) {
    throw new Error("Email or password is incorrect.");
  }

  return localUser(user);
};

const registerLocally = async ({ fullName, email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const normalizedName = String(fullName || "").trim();
  const users = readLocalUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account with this email already exists.");
  }

  const salt = createSalt();
  const user = {
    id: normalizedEmail,
    fullName: normalizedName,
    email: normalizedEmail,
    role: "user",
    salt: encodeSalt(salt),
    passwordHash: await hashPassword(password, salt),
  };

  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify([...users, user]));
  return localUser(user);
};

export const login = async (credentials) => {
  if (!API_BASE_URL) return loginLocally(credentials);
  return (await request("/auth/login", { method: "POST", body: JSON.stringify(credentials) })).user;
};

export const register = async (details) => {
  if (!API_BASE_URL) return registerLocally(details);
  return (await request("/auth/register", { method: "POST", body: JSON.stringify(details) })).user;
};

export const logout = async () => {
  if (!API_BASE_URL) return;
  return request("/auth/logout", { method: "POST" });
};

export const getCurrentUser = async () => {
  if (!API_BASE_URL) {
    const saved = localStorage.getItem(LOCAL_SESSION_KEY);
    return saved ? JSON.parse(saved) : null;
  }
  return (await request("/auth/me")).user;
};
