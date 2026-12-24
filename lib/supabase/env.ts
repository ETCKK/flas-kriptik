import { z } from "zod";

const supabaseEnvSchema = z.object({
    url: z.url("NEXT_PUBLIC_SUPABASE_URL geçerli bir URL olmalı."),
    publishableKey: z.string().trim().min(1, "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY boş olamaz."),
});

type SupabaseEnv = z.infer<typeof supabaseEnvSchema>;

export function parseSupabaseEnv(url: string | undefined, publishableKey: string | undefined): SupabaseEnv {
    const result = supabaseEnvSchema.safeParse({ url: url ?? "", publishableKey: publishableKey ?? "" });
    if (!result.success) {
        throw new Error(`Supabase ortam değişkenleri eksik veya hatalı: ${result.error.issues.map((issue) => issue.message).join(" ")}`);
    }
    return result.data;
}

export function supabaseEnv(): SupabaseEnv {
    return parseSupabaseEnv(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

export type { SupabaseEnv };
