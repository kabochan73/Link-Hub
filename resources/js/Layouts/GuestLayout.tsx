import type { ReactNode } from 'react';

type Props = {
    title: string;
    children: ReactNode;
};

export default function GuestLayout({ title, children }: Props) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-sm space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                {children}
            </div>
        </div>
    );
}
