"use server"

import { signUpSchema, signInSchema } from '../schemas/user-schema'
import type { SignUpFormData, SignInFormData } from '../schemas/user-schema'
import bcryptjs from "bcryptjs";
import { signIn, signOut } from '@/auth';
import { prisma } from "@/prisma/prisma";

// Constants
const BCRYPT_SALT_ROUNDS = 12;
// Utility function for consistent password hashing
async function hashPassword(password: string): Promise<string> {
  const salt = await bcryptjs.genSalt(BCRYPT_SALT_ROUNDS);
  return bcryptjs.hash(password, salt);
}


export async function SignUpUserData(data: SignUpFormData) {
    const result = signUpSchema.safeParse(data)

    if (!result.success) {
        const errors: Record<string, string> = {}
        result.error.issues.forEach(err => {
            if (err.path.length > 0) {
                errors[String(err.path[0])] = err.message
                console.log("err", err.message)
            }
        })

        return { isValid: false, errors }
    }

    // Check if user with the same email already exists
    const existingUser = await prisma.user.findUnique({
        where: { email: result.data.email }
    });
    
    if (existingUser) {
        return { 
            isValid: false, 
            errors: { email: "A user with this email already exists." } }
    }   

      // Hash password and create user
    const hashedPassword = await hashPassword(result.data.password);
    
    await prisma.user.create({
        data: {
            email: result.data.email,       
            password: hashedPassword,
            first_name: result.data.first_name,
            last_name: result.data.last_name,
            isactive: true,
        }
    });

    return { isValid: true, errors: {} }
}

export async function SignInUserData(data: SignInFormData) {
    const result = signInSchema.safeParse(data)
    if (!result.success) {
        const errors: Record<string, string> = {}
        result.error.issues.forEach(err => {
            if (err.path.length > 0) {
                errors[String(err.path[0])] = err.message
            }
        })
        return { isValid: false, errors }
    }
    
    try {
        // Sign in user using NextAuth's signIn function
        const signInResult = await signIn('credentials', {
            redirect: false,    
            email: result.data.email,
            password: result.data.password,
        })

        if (signInResult?.error) {
            return { 
                isValid: false, 
                errors: { "error": signInResult.error } 
            }          
        }
        return { isValid: true, errors: {} }

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An error occurred during sign-in'
        if (errorMessage.toLowerCase().includes('password')) {
            return { 
                isValid: false, 
                errors: { password: errorMessage } 
            }
        } 
        else if (errorMessage.toLowerCase().includes('email')) {
            return { 
                isValid: false, 
                errors: { email: errorMessage } 
            }
        }else {
            return { 
                isValid: false, 
                errors: { "error": errorMessage } 
            }
        }
    }
}

export async function validateCredentials(email: string, password: string) {
            // Find user by email
            const user = await prisma.user.findUnique({
              where: { email }
            });
    
            if (!user) {
              throw new Error(`No user with this email was found`);
            }
    
            // Verify password
            const isPasswordValid = await bcryptjs.compare(password, user.password);
    
            if (!isPasswordValid) {
              throw new Error("Invalid password. Please try again.");
            }
    
            // Check if user account is active
            if (!user.isactive) {
              throw new Error("Account is inactive");
            }
    
}

export async function handleSignOut() {
  await signOut({ redirectTo: '/' })
}