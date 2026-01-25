import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { signInSchema } from "./schemas/user-schema";
import { prisma } from "./prisma/prisma";
import bcryptjs from "bcryptjs";

class CustomError extends CredentialsSignin {
  constructor(message: string) {
    super();
    this.message = message;
  }
}
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      authorize: async (credentials) => {
        // Validate input
        const parsed = signInSchema.safeParse(credentials);
        
        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;

        // Find user by email
        const user = await prisma.user.findUnique({
          where: { email }
        });

        if (!user) {
          throw new CustomError(`No user with this email was found`);
        }

        // Verify password
        const isPasswordValid = await bcryptjs.compare(password, user.password);

        if (!isPasswordValid) {
          throw new CustomError("Invalid password. Please try again.");
        }

        // Check if user account is active
        if (!user.isactive) {
          throw new CustomError("Account is inactive");
        }

        // Return user object
        return {
          id: user.id,
          email: user.email,
          name: user.name || `${user.first_name} ${user.last_name}`,
          image: user.image,
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
      }
      return session;
    }
  },
  pages: {
    signIn: '/signin',
  },
  session: {
    strategy: "jwt"
  }
})