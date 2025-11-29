"use client";

import { Suspense, useState } from "react";
import { Form, useNavigation } from "react-router";
import { RemoteFormField, RemoteButton } from "./RemoteComponents";

interface LoginFormProps {
  error?: string;
}

/**
 * LoginForm - Client Component with Module Federation
 * 
 * Uses atomic-shared components via Module Federation
 */
export function LoginForm({ error }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <Suspense fallback={<div className="text-center">読み込み中...</div>}>
      <Form method="post" className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <RemoteFormField
          label="メールアドレス"
          name="email"
          type="email"
          value={email}
          onChange={setEmail}
          required
        />

        <RemoteFormField
          label="パスワード"
          name="password"
          type="password"
          value={password}
          onChange={setPassword}
          required
        />

        <RemoteButton
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "ログイン中..." : "ログイン"}
        </RemoteButton>
      </Form>
    </Suspense>
  );
}
