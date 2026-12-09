import LogoutButton from "@/components/logoutButton";
import { createClient } from "@/utils/supabase/server";

async function UserContent() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">
          Welcome {user.user_metadata?.full_name}
        </h2>

        <p className="my-3 text-lg">{user.email}</p>

        <LogoutButton />
      </div>
    );
  }
  return null;
}
export default UserContent;
