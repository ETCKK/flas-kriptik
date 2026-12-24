import { afterEach, describe, expect, it, vi } from "vitest";
import { parseSupabaseEnv, supabaseEnv } from "./env";

const URL = "http://127.0.0.1:54321";
const KEY = "sb_publishable_test";

describe("parseSupabaseEnv", () => {
    it("accepts a valid url and key", () => {
        expect(parseSupabaseEnv(URL, KEY)).toEqual({ url: URL, publishableKey: KEY });
    });

    it("rejects a missing url", () => {
        expect(() => parseSupabaseEnv(undefined, KEY)).toThrow("NEXT_PUBLIC_SUPABASE_URL");
    });

    it("rejects a malformed url", () => {
        expect(() => parseSupabaseEnv("not a url", KEY)).toThrow("NEXT_PUBLIC_SUPABASE_URL");
    });

    it("rejects an empty key", () => {
        expect(() => parseSupabaseEnv(URL, "  ")).toThrow("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
    });
});

describe("supabaseEnv", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("reads both values from the environment", () => {
        vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", URL);
        vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", KEY);
        expect(supabaseEnv()).toEqual({ url: URL, publishableKey: KEY });
    });

    it("throws when the environment is empty", () => {
        vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
        vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
        expect(() => supabaseEnv()).toThrow();
    });
});
