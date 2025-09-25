import { z } from 'zod'

export const preorderSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  quantity: z.coerce.number().int().min(1).max(10).default(1),
  variant: z.string().min(1),
  notes: z.string().max(1000).optional(),
})

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10).max(5000),
})

export const newsletterSchema = z.object({
  email: z.string().email(),
})

export type PreorderInput = z.infer<typeof preorderSchema>
export type ContactInput = z.infer<typeof contactSchema>
export type NewsletterInput = z.infer<typeof newsletterSchema>
