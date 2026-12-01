import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import prisma from '../../../lib/db';

const providers = [
  CredentialsProvider({
    name: 'Quick Demo Login',
    credentials: {
      name: { label: 'Your Name', type: 'text', placeholder: 'Swarali' },
      email: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
    },
    async authorize(credentials) {
      if (!credentials?.email) return null;

      let user = await prisma.user.findUnique({
        where: { email: credentials.email },
      });

      if (!user) {
        user = await prisma.user.create({
          data: {
            email: credentials.email,
            name: credentials.name || credentials.email.split('@')[0],
          },
        });
      }

      return user;
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.unshift(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers,
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async session({ session, token }) {
      if (session?.user && token?.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);