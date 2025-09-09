import {z} from 'zod'

export const usernameValidation = z
.string()
.min(2,"username must be at 2 character")
.max(20,'must be no more than 20 character')
.regex(/^(?=.*[!@#$%^&*(),.?":{}|<>]).+$/,'username ,sust contain special charcter')


export const signUpSchema = z.object({
    username:usernameValidation,
   email: z.string().email({ message: 'Invalid Email Address' }),
   password:z.string().min(6,{message:'password of atleast 6 character'})
});
