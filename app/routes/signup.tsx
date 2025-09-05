import { auth } from "~/utils/auth.server";
import type { Route } from "./+types/signup";
import z from "zod";
import { data, Form } from "react-router";

const signInSchema = z.object({
  name: z.string().min(5),
  email: z.email(),
  password: z.string().min(8),
});

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let email = formData.get("email");
  let name = formData.get("name");
  let password = formData.get("password");
  console.log({ name, email, password });

  const validate = signInSchema.safeParse({ name, email, password });
  if (!validate.success) {
    const tree = z.treeifyError(validate.error);
    return data(tree.properties);
  }

  const response = await auth.api.signUpEmail({
    body: {
      email: validate.data.email,
      name: validate.data.name,
      password: validate.data.password,
    },
    asResponse: true,
  });
  console.log(response);
  return data(response);
}

export default function SignIn() {
  return (
    <div className="flex flex-col pt-10 items-center justify-center">
      <h2 className="my-4">Sign Up</h2>
      <Form method="post" className="flex flex-col gap-2 ">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border border-gray-700 rounded-lg p-1"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border border-gray-700 rounded-lg p-1"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border border-gray-700 rounded-lg p-1"
        />
        <button
          type="submit"
          className="bg-gray-700 text-white w-full p-1 rounded-lg"
        >
          Sign Up
        </button>
      </Form>
    </div>
  );
}
