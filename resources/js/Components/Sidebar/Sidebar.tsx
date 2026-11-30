import { Link, router } from '@inertiajs/react';
import { Bookmark, LogOut, Pencil, Trash2 } from 'lucide-react';
import type { CategoryListItem } from '../../types';

type Props = {
    categories: CategoryListItem[];
    currentCategoryId?: number;
    onCreateClick: () => void;
    onEditClick: (category: CategoryListItem) => void;
    onDeleteClick: (category: CategoryListItem) => void;
};

export default function Sidebar({
    categories,
    currentCategoryId,
    onCreateClick,
    onEditClick,
    onDeleteClick,
}: Props) {
    const logout = () => {
        router.post('/logout');
    };

    return (
        <aside className="flex w-64 flex-col bg-gray-900 text-gray-300">
            <div className="flex items-center gap-2 px-6 py-4 text-xl font-bold text-white">
                <Bookmark className="size-5" />
                LinkHub
            </div>

            <div className="flex items-center justify-between px-6 py-2">
                <span className="text-sm font-semibold tracking-wider text-gray-400 uppercase">
                    Categories
                </span>
                <button
                    type="button"
                    onClick={onCreateClick}
                    className="flex size-6 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-500"
                    aria-label="カテゴリーを追加"
                >
                    +
                </button>
            </div>

            <ul className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
                {categories.map((c) => {
                    const isActive = currentCategoryId === c.id;

                    return (
                        <li
                            key={c.id}
                            className={`group flex items-center justify-between rounded-lg px-3 py-2 ${
                                isActive ? 'bg-indigo-600 text-white' : 'hover:bg-gray-800'
                            }`}
                        >
                            <Link href={`/categories/${c.id}`} className="flex-1 truncate">
                                {c.name}
                            </Link>
                            <span className="hidden gap-1 group-hover:flex">
                                <button type="button" onClick={() => onEditClick(c)} aria-label="編集">
                                    <Pencil className="size-3.5" />
                                </button>
                                <button type="button" onClick={() => onDeleteClick(c)} aria-label="削除">
                                    <Trash2 className="size-3.5" />
                                </button>
                            </span>
                        </li>
                    );
                })}
            </ul>

            <button
                type="button"
                onClick={logout}
                className="flex items-center gap-2 border-t border-gray-700 px-6 py-3 text-left hover:bg-gray-800"
            >
                <LogOut className="size-4" />
                Logout
            </button>
        </aside>
    );
}
