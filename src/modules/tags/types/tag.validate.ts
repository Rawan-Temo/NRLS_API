import { z } from "zod";

export const createTagSchema = z.object({
  name_ar: z.string().min(3).max(30),
  name_ku: z.string().min(3).max(30),
  name_en: z.string().min(3).max(30),
    slug: z.string().min(3).max(60),
  
});
