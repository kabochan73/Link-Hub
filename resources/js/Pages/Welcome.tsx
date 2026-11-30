import { Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-800">LinkHub</h1>
            <p className="mt-4 max-w-md text-gray-600">
                増えすぎたブックマークを、カテゴリーごとにまとめて管理。
                <br />
                Chromeのブックマークから、
                <br />
                カテゴリーページ経由で目的のリンクへ。
            </p>

            <div className="mt-8 flex gap-4">
                <Link
                    href="/login"
                    className="rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
                >
                    ログイン
                </Link>
                <Link
                    href="/register"
                    className="rounded-lg border border-gray-600 px-6 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-100"
                >
                    新規登録
                </Link>
            </div>
        </div>
    );
}
