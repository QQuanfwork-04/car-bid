export interface FakeUser {
  id: string;
  fullName: string;
  email: string;
  roles: ("buyer" | "seller")[];
  isAdmin: boolean;
}

const DEMO_USERS = [
  {
    id: "u_101",
    fullName: "Nguyen Van A",
    email: "vananguyen@gmail.com",
    password: "123",
    roles: ["buyer", "seller"] as ("buyer" | "seller")[],
    isAdmin: false,
  },
  {
    id: "u_999",
    fullName: "Admin CarBid",
    email: "admin@carbid.local",
    password: "123",
    roles: ["buyer", "seller"] as ("buyer" | "seller")[],
    isAdmin: true,
  },
];

export async function fakeLogin(
  email: string,
  password: string
): Promise<{ user: FakeUser }> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const cleanEmail = email.trim().toLowerCase();
  const matched = DEMO_USERS.find(
    (u) => u.email === cleanEmail && u.password === password
  );

  if (!matched) {
    throw new Error(
      "Email hoặc mật khẩu không đúng (Thử: vananguyen@gmail.com / 123)"
    );
  }

  const user: FakeUser = {
    id: matched.id,
    fullName: matched.fullName,
    email: matched.email,
    roles: matched.roles,
    isAdmin: matched.isAdmin,
  };

  localStorage.setItem("carbid_user", JSON.stringify(user));
  return { user };
}

export function getCurrentFakeUser(): FakeUser | null {
  const raw = localStorage.getItem("carbid_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as FakeUser;
  } catch {
    return null;
  }
}

export function fakeLogout() {
  localStorage.removeItem("carbid_user");
}