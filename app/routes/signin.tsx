import z from "zod";
import type { Route } from "./+types/signin";
import { data, Form, redirect } from "react-router";
import { auth } from "~/utils/auth.server";

const signinSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export async function loader({ request }: Route.LoaderArgs) {
  const session = await auth.api.getSession(request);
  if (session) throw redirect("/protected");
  return;
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  let email = formData.get("email");
  let password = formData.get("password");
  const validate = signinSchema.safeParse({ email, password });
  if (!validate.success) {
    const tree = z.treeifyError(validate.error);
    return data({ success: false, errors: tree.properties });
  }
  const response = await auth.api.signInEmail({
    body: {
      email: validate.data.email,
      password: validate.data.password,
    },
    asResponse: true,
  });
  return data(
    { success: true, errors: undefined },
    { headers: response.headers },
  );
}

export default function SignIn({ actionData }: Route.ComponentProps) {
  return (
    <div className="flex flex-col pt-10 items-center justify-center w-full">
      <h2 className="my-4">Sign In</h2>
      <Form method="post" className="flex flex-col gap-2 w-1/4 ">
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border border-gray-700 rounded-lg p-1"
        />
        {!actionData?.success && actionData?.errors?.email && (
          <small className="text-red-500">
            {actionData.errors.email.errors}
          </small>
        )}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border border-gray-700 rounded-lg p-1"
        />
        {!actionData?.success && actionData?.errors?.password && (
          <small className="text-red-500">
            {actionData.errors.password.errors}
          </small>
        )}

        <button
          type="submit"
          className="bg-gray-700 text-white w-full p-1 rounded-lg cursor-pointer hover:bg-gray-800"
        >
          Sign Up
        </button>
      </Form>
    </div>
  );
}
