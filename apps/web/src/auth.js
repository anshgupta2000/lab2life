/**
 * WARNING: This file connects this app to Create's internal auth system. Do
 * not attempt to edit it. Do not import @auth/create or @auth/create
 * anywhere else or it may break. This is an internal package.
 */
import CreateAuth from "@auth/create";
import Credentials from "@auth/core/providers/credentials";
import sql from "./app/api/utils/sql.js";
import { hash, verify } from "argon2";

export const { auth } = CreateAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
        action: {
          label: "Action",
          type: "text",
        },
      },
      async authorize(credentials) {
        const { email, password, action } = credentials;

        if (!email || !password) {
          throw new Error("Email and password are required");
        }

        try {
          if (action === "signup") {
            // Check if user already exists
            const existingUser = await sql`
              SELECT id FROM auth_users WHERE email = ${email}
            `;

            if (existingUser.length > 0) {
              throw new Error("EmailCreateAccount");
            }

            // Hash the password
            const hashedPassword = await hash(password);

            // Create new user
            const newUser = await sql`
              INSERT INTO auth_users (email, name)
              VALUES (${email}, ${email.split("@")[0]})
              RETURNING id, email, name
            `;

            // Create auth account record
            await sql`
              INSERT INTO auth_accounts ("userId", type, provider, "providerAccountId", password)
              VALUES (${newUser[0].id}, 'credentials', 'credentials', ${email}, ${hashedPassword})
            `;

            return {
              id: newUser[0].id.toString(),
              email: newUser[0].email,
              name: newUser[0].name,
            };
          } else {
            // Handle signin - verify existing user
            const user = await sql`
              SELECT u.id, u.email, u.name, a.password
              FROM auth_users u
              JOIN auth_accounts a ON u.id = a."userId"
              WHERE u.email = ${email} AND a.provider = 'credentials'
            `;

            if (user.length === 0) {
              throw new Error("CredentialsSignin");
            }

            // Verify password
            const isValidPassword = await verify(user[0].password, password);

            if (!isValidPassword) {
              throw new Error("CredentialsSignin");
            }

            return {
              id: user[0].id.toString(),
              email: user[0].email,
              name: user[0].name,
            };
          }
        } catch (error) {
          console.error("Auth error:", error);
          throw error;
        }
      },
    }),
  ],
  pages: {
    signIn: "/account/signin",
    signOut: "/account/logout",
  },
});
