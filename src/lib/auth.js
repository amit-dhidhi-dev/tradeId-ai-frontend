import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                try {
                    const formData = new URLSearchParams();
                    formData.append('username', credentials.email);
                    formData.append('password', credentials.password);

                    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login`, {
                        method: 'POST',
                        body: formData,
                        headers: { "Content-Type": "application/x-www-form-urlencoded" }
                    })

                    const data = await res.json()

                    if (res.ok && data.access_token) {
                        // Decode JWT or fetch user info here; for now, return the token data
                        // NextAuth expects a user object. We can store the token in the session.
                        return {
                            email: credentials.email,
                            accessToken: data.access_token
                        }
                    }
                    return null
                } catch (error) {
                    console.error("Auth error:", error)
                    return null
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.accessToken
                token.email = user.email
            }
            return token
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.accessToken = token.accessToken
                session.user.email = token.email
            }
            return session
        }
    },
    pages: {
        signIn: '/login',
    }
})
