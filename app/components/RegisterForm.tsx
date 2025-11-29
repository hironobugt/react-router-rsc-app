"use client";

import { Suspense, useState } from "react";
import { Form, useNavigation } from "react-router";
import { RemoteFormField, RemoteButton } from "./RemoteComponents";

interface RegisterFormProps {
  errors?: Record<string, string>;
}

/**
 * RegisterForm - Client Component with Module Federation
 * 
 * Uses atomic-shared components via Module Federation:
 * - RemoteFormField (Label + Input + Error)
 * - RemoteButton
 */
export function RegisterForm({ errors }: RegisterFormProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <Suspense fallback={<div className="text-center">読み込み中...</div>}>
      <Form method="post" className="space-y-6">
        {errors?.general && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {errors.general}
          </div>
        )}

        <RemoteFormField
          label="ユーザー名"
          name="username"
          type="text"
          value={username}
          onChange={setUsername}
          error={errors?.username}
          required
        />

        <RemoteFormField
          label="メールアドレス"
          name="email"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors?.email}
          required
        />

        <RemoteFormField
          label="パスワード"
          name="password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors?.password}
          required
        />

        <RemoteButton
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "登録中..." : "登録"}
        </RemoteButton>
      </Form>
    </Suspense>
  );
}
