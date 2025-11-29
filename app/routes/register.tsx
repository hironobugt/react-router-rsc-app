import { redirect } from "react-router";
import type { Route } from "./+types/register";
import { userService } from "~/services/user.service";
import { RegisterForm } from "~/components/RegisterForm";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ユーザー登録 - User Management System (RSC)" },
    { name: "description", content: "新しいアカウントを作成" },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const username = formData.get("username") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const result = await userService.createUser({
    username,
    email,
    password,
  });

  if (!result.success) {
    return { errors: result.errors || {} };
  }

  return redirect("/login");
}

/**
 * Register Page - Server Component
 * 
 * This is a React Server Component that renders on the server.
 * The form itself is a Client Component for interactivity.
 */
export function ServerComponent({ actionData }: Route.ComponentProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            ユーザー登録 (RSC)
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            または{' '}
            <a
              href="/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              ログインする
            </a>
          </p>
        </div>

        <div className="mt-8 bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-800">
              🚀 <strong>React Server Component:</strong> このページはサーバーで実行されます
            </p>
          </div>

          <RegisterForm errors={actionData?.errors} />
        </div>
      </div>
    </div>
  );
}
