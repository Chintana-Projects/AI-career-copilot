
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.121.0";
import {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
} from "./supabase-config.js";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
export async function signUp(email, password) {
    return await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: `${window.location.origin}/`
        }
    });
}

export async function signIn(email, password) {
    return await supabase.auth.signInWithPassword({
        email,
        password
    });
}

export async function getSession() {
    return await supabase.auth.getSession();
}

export async function signOut() {
    return await supabase.auth.signOut();
}

export async function requireAuth() {
    const { data, error } = await getSession();

    if (error || !data.session) {
        window.location.replace("login.html");
        return null;
    }

    return data.session;
}
