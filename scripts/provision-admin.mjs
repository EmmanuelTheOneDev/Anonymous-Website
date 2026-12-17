import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before provisioning admins.");
  process.exit(1);
}

const emails = (process.env.ADMIN_EMAILS ?? "diranoye2020@gmail.com,Oyewaleoreoluwa23@gmail.com")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);
const password = process.env.ADMIN_INITIAL_PASSWORD;

const supabase = createClient(url, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

let failures = 0;

for (const email of emails) {
  const { data: listed, error: lookupError } = await supabase.auth.admin.listUsers({
    perPage: 1000,
  });
  if (lookupError) {
    console.error(`Could not look up ${email}: ${lookupError.message}`);
    failures += 1;
    continue;
  }

  let user = (listed?.users ?? []).find((candidate) => candidate.email?.toLowerCase() === email);
  if (!user) {
    if (!password) {
      console.error(`${email} has no Auth user. Set ADMIN_INITIAL_PASSWORD or add the user in Supabase Dashboard → Authentication → Users.`);
      failures += 1;
      continue;
    }
    const { data: created, error: createError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (createError || !created.user) {
      console.error(`Could not create ${email}: ${createError?.message ?? "unknown error"}`);
      failures += 1;
      continue;
    }
    user = created.user;
  }

  const { error: profileError } = await supabase.from("admin_profiles").upsert(
    { user_id: user.id, display_name: email.split("@")[0], role: "admin" },
    { onConflict: "user_id" },
  );
  if (profileError) {
    console.error(`Could not grant admin profile to ${email}: ${profileError.message}`);
    failures += 1;
    continue;
  }

  console.log(`Admin ready: ${email}`);
}

if (failures) process.exitCode = 1;
