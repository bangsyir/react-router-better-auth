import type { Route } from "./+types/protected";
import { auth } from "~/utils/auth.server";
import { redirect } from "react-router";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await auth.api.getSession(request);
  if (!session) throw redirect("/signin");
  return;
}

export default function Protected({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <h1>This is protected</h1>
      <div>{loaderData}</div>
    </div>
  );
}
