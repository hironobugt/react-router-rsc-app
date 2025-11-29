import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export function ServerComponent() {
  return (
    <div>
      <Welcome />
      <div className="mt-8 p-6 border-t border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">
          🚀 React Server Components (RSC) User Management System
        </h2>
        <p className="mb-4 text-gray-700">
          このアプリケーションは React Router v7 の実験的な RSC Framework Mode で構築されています。
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">✨ Server Components</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• サーバーで実行、完全な HTML を送信</li>
              <li>• データベースへの直接アクセス</li>
              <li>• useState/useEffect は使用不可</li>
              <li>• SEO に最適</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-2">⚡ Client Components</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• "use client" でマーク</li>
              <li>• すべての React hooks が使用可能</li>
              <li>• イベントハンドラーが使用可能</li>
              <li>• 対話的な UI に最適</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-4">
          <a
            href="/register"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-sm"
          >
            ユーザー登録
          </a>
          <a
            href="/login"
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 shadow-sm"
          >
            ログイン
          </a>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm text-yellow-800">
            ⚠️ <strong>注意:</strong> RSC Framework Mode は実験的機能です。
            今後破壊的変更がある可能性があります。
          </p>
        </div>
      </div>
    </div>
  );
}
