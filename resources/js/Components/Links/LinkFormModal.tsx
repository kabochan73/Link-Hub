import { router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import type { LinkItem } from '../../types';

type Props =
    | { mode: 'create'; categoryId: number; onClose: () => void }
    | { mode: 'edit'; link: LinkItem; onClose: () => void };

export default function LinkFormModal(props: Props) {
    const { mode, onClose } = props;
    const [title, setTitle] = useState(mode === 'edit' ? props.link.title : '');
    const [url, setUrl] = useState(mode === 'edit' ? props.link.url : '');

    const submit = (e: FormEvent) => {
        e.preventDefault();

        if (mode === 'create') {
            router.post(`/categories/${props.categoryId}/links`, { title, url }, { onSuccess: onClose });
        } else {
            router.patch(`/links/${props.link.id}`, { title, url }, { onSuccess: onClose });
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="absolute inset-0" onClick={onClose} />
            <form
                onSubmit={submit}
                className="relative w-full max-w-sm space-y-3 rounded-2xl bg-white p-6 shadow-xl"
            >
                <h3 className="font-bold text-gray-900">
                    {mode === 'create' ? 'リンクを追加' : 'リンクを編集'}
                </h3>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="タイトル"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    autoFocus
                />
                <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                    type="submit"
                    className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500"
                >
                    {mode === 'create' ? '追加' : '保存'}
                </button>
            </form>
        </div>
    );
}
