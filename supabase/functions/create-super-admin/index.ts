/**
 * Edge Function: create-super-admin
 *
 * Secure server-side bootstrap that provisions the first Super Admin account.
 * Uses the Supabase service_role key (server-side only — never exposed to browser).
 *
 * Flow:
 *   1. Validate BOOTSTRAP_SECRET header — prevents unauthorized calls
 *   2. Read SUPER_ADMIN_EMAIL + SUPER_ADMIN_PASSWORD from environment
 *   3. Check if user already exists in auth.users — idempotent
 *   4. Create Supabase Auth user with email_confirm: true
 *   5. Upsert profile with role = 'super_admin'
 *   6. Assign super_admin role in user_roles table
 *   7. Verify is_super_admin() returns true
 *
 * Security: NEVER expose service_role key to frontend.
 * This function is only called once during initial deployment setup.
 *
 * Required Supabase secrets (set via dashboard or CLI):
 *   BOOTSTRAP_SECRET   — a strong random string you choose, used as a bearer token
 *   SUPER_ADMIN_EMAIL  — the email for the first admin
 *   SUPER_ADMIN_PASSWORD — strong password (min 12 chars recommended)
 */

import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-bootstrap-secret',
};

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // ── 1. Validate bootstrap secret ─────────────────────────────────────────
    const bootstrapSecret = Deno.env.get('BOOTSTRAP_SECRET');
    if (!bootstrapSecret) {
      return new Response(
        JSON.stringify({ error: 'BOOTSTRAP_SECRET is not configured on this function.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const providedSecret = req.headers.get('x-bootstrap-secret');
    if (!providedSecret || providedSecret !== bootstrapSecret) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized — invalid or missing x-bootstrap-secret header.' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // ── 2. Read credentials from environment ─────────────────────────────────
    const email = Deno.env.get('SUPER_ADMIN_EMAIL');
    const password = Deno.env.get('SUPER_ADMIN_PASSWORD');

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: 'SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD must be set as secrets.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    if (password.length < 8) {
      return new Response(
        JSON.stringify({ error: 'SUPER_ADMIN_PASSWORD must be at least 8 characters.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // ── 3. Create admin Supabase client (service_role — server-side only) ────
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const adminClient = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // ── 4. Check if user already exists ──────────────────────────────────────
    const { data: existingUsers } = await adminClient.auth.admin.listUsers();
    const existingUser = existingUsers?.users?.find(u => u.email === email);

    let userId: string;
    let wasCreated = false;

    if (existingUser) {
      userId = existingUser.id;
    } else {
      // ── 5. Create Auth user with email pre-confirmed ──────────────────────
      const { data: newUser, error: createError } = await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: 'Super Administrator' },
      });

      if (createError || !newUser?.user) {
        return new Response(
          JSON.stringify({ error: `Failed to create auth user: ${createError?.message}` }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        );
      }

      userId = newUser.user.id;
      wasCreated = true;
    }

    // ── 6. Upsert profile with super_admin role ───────────────────────────────
    const { error: profileError } = await adminClient
      .from('profiles')
      .upsert({
        id: userId,
        email,
        full_name: 'Super Administrator',
        role: 'super_admin',
        is_active: true,
      }, { onConflict: 'id' });

    if (profileError) {
      return new Response(
        JSON.stringify({ error: `Profile upsert failed: ${profileError.message}` }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // ── 7. Assign super_admin in user_roles (idempotent) ─────────────────────
    const { data: superAdminRole } = await adminClient
      .from('roles')
      .select('id')
      .eq('name', 'super_admin')
      .maybeSingle();

    if (superAdminRole?.id) {
      // Check if assignment already exists before inserting
      const { data: existingAssignment } = await adminClient
        .from('user_roles')
        .select('id')
        .eq('user_id', userId)
        .eq('role_id', superAdminRole.id)
        .maybeSingle();

      if (!existingAssignment) {
        const { error: roleError } = await adminClient
          .from('user_roles')
          .insert({ user_id: userId, role_id: superAdminRole.id });

        if (roleError) {
          // Non-fatal — profile.role already set to super_admin
          console.warn('user_roles insert warning:', roleError.message);
        }
      }
    }

    // ── 8. Verify is_super_admin() via direct profile check ──────────────────
    const { data: profile } = await adminClient
      .from('profiles')
      .select('role, is_active')
      .eq('id', userId)
      .maybeSingle();

    const verified = profile?.role === 'super_admin' && profile?.is_active === true;

    return new Response(
      JSON.stringify({
        success: true,
        wasCreated,
        userId,
        email,
        role: profile?.role,
        isActive: profile?.is_active,
        isSuperAdmin: verified,
        message: wasCreated
          ? `Super Admin created successfully. You can now sign in at /admin/login.`
          : `Super Admin already existed. Profile and role assignment have been verified/updated.`,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );

  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  }
});
