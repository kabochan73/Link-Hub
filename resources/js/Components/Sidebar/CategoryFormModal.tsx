import { router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import type { CategoryListItem } from '../../types';

type Props =
    | { mode: 'create'; onClose: () => void }
    | { mode: 'edit'; category: CategoryListItem; onClose: () => void };

export default function CategoryFormModal(props: Props) {
    const { mode, onClose } = props;
    const [name, setName] = useState(mode === 'edit' ? props.category.name : '');

    const submit = (e: FormEvent) => {
        e.preventDefault();

        if (mode === 'create') {
            router.post('/categories', { name }, { onSuccess: onClose });
        } else {
            router.patch(`/categories/${props.category.id}`, { name }, { onSuccess: onClose });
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
                    {mode === 'create' ? 'カテゴリーを作成' : 'カテゴリー名を変更'}
                </h3>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    autoFocus
                />
                <button
                    type="submit"
                    className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500"
                >
                    {mode === 'create' ? '作成' : '保存'}
                </button>
            </form>
        </div>
    );
}
