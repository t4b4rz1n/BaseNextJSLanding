export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    refresh: "/auth/refresh",
    me: "/auth/me",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
  },

  users: {
    list: "/users",
    detail: (id: string | number) => `/users/${id}`,
    create: "/users",
    update: (id: string | number) => `/users/${id}`,
    delete: (id: string | number) => `/users/${id}`,
  },

  contact: {
    submit: "/contact",
    newsletter: "/newsletter/subscribe",
  },

  posts: {
    list: "/posts",
    detail: (id: string | number) => `/posts/${id}`,
    create: "/posts",
    update: (id: string | number) => `/posts/${id}`,
    delete: (id: string | number) => `/posts/${id}`,
  },
} as const;

export type Endpoints = typeof endpoints;
