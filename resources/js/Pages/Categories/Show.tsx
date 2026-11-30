import { Link, router } from '@inertiajs/react';
import { Bookmark, LogOut, Pencil, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';

type CategoryListItem = {
    id: number;
    name: string;
};

type LinkItem = {
    id: number;
    title: string;
    url: string;
};

type CategoryWithLinks = CategoryListItem & {
    links: LinkItem[];
};

type Props = {
    categories: CategoryListItem[];
    category: CategoryWithLinks | null;
};

export default function Show({ categories, category }: Props) {
    const [showCategoryCreate, setShowCategoryCreate] = useState(false);
    const [editingCategory, setEditingCategory] = useState<CategoryListItem | null>(null);
    const [categoryName, setCategoryName] = useState('');

    const [showLinkCreate, setShowLinkCreate] = useState(false);
    const [editingLink, setEditingLink] = useState<LinkItem | null>(null);
    const [linkTitle, setLinkTitle] = useState('');
    const [linkUrl, setLinkUrl] = useState('');

    const openCategoryCreate = () => {
        setCategoryName('');
        setShowCategoryCreate(true);
    };

    const openCategoryEdit = (c: CategoryListItem) => {
        setCategoryName(c.name);
        setEditingCategory(c);
    };

    const submitCategoryCreate = (e: FormEvent) => {
        e.preventDefault();
        router.post(
            '/categories',
            { name: categoryName },
            { onSuccess: () => setShowCategoryCreate(false) },
        );
    };

    const submitCategoryEdit = (e: FormEvent) => {
        e.preventDefault();

        if (!editingCategory) {
            return;
        }

        router.patch(
            `/categories/${editingCategory.id}`,
            { name: categoryName },
            { onSuccess: () => setEditingCategory(null) },
        );
    };

    const destroyCategory = (c: CategoryListItem) => {
        if (confirm(`「${c.name}」を削除しますか?`)) {
            router.delete(`/categories/${c.id}`);
        }
    };

    const logout = () => {
        router.post('/logout');
    };

    const openLinkCreate = () => {
        setLinkTitle('');
        setLinkUrl('');
        setShowLinkCreate(true);
    };

    const openLinkEdit = (l: LinkItem) => {
        setLinkTitle(l.title);
        setLinkUrl(l.url);
        setEditingLink(l);
    };

    const submitLinkCreate = (e: FormEvent) => {
        e.preventDefault();

        if (!category) {
            return;
        }

        router.post(
            `/categories/${category.id}/links`,
            { title: linkTitle, url: linkUrl },
            { onSuccess: () => setShowLinkCreate(false) },
        );
    };

    const submitLinkEdit = (e: FormEvent) => {
        e.preventDefault();

        if (!editingLink) {
            return;
        }

        router.patch(
            `/links/${editingLink.id}`,
            { title: linkTitle, url: linkUrl },
            { onSuccess: () => setEditingLink(null) },
        );
    };

    const destroyLink = (l: LinkItem) => {
        if (confirm(`「${l.title}」を削除しますか?`)) {
            router.delete(`/links/${l.id}`);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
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
                        onClick={openCategoryCreate}
                        className="flex size-6 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-500"
                        aria-label="カテゴリーを追加"
                    >
                        +
                    </button>
                </div>

                <ul className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
                    {categories.map((c) => {
                        const isActive = category?.id === c.id;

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
                                    <button
                                        type="button"
                                        onClick={() => openCategoryEdit(c)}
                                        aria-label="編集"
                                    >
                                        <Pencil className="size-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => destroyCategory(c)}
                                        aria-label="削除"
                                    >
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

            <main className="flex-1 p-8">
                {!category ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-16 text-center text-gray-500">
                        カテゴリーを作成しましょう
                    </div>
                ) : (
                    <>
                        <div className="mb-6 flex items-center justify-between">
                            <h1 className="text-4xl font-bold text-gray-900">{category.name}</h1>
                            <button
                                type="button"
                                onClick={openLinkCreate}
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
                            >
                                + リンクを追加
                            </button>
                        </div>

                        {category.links.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-16 text-center text-gray-500">
                                リンクを登録しましょう
                            </div>
                        ) : (
                            <ul className="grid grid-cols-2 gap-4">
                                {category.links.map((l) => (
                                    <li key={l.id}>
                                        <a
                                            href={l.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex items-start justify-between rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md"
                                        >
                                            <div className="min-w-0">
                                                <p className="text-xl font-bold text-gray-900 pb-2">
                                                    {l.title}
                                                </p>
                                                <p className="truncate text-sm text-blue-600">
                                                    {l.url}
                                                </p>
                                            </div>
                                            <span className="hidden gap-1 group-hover:flex">
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        openLinkEdit(l);
                                                    }}
                                                    aria-label="編集"
                                                >
                                                    <Pencil className="size-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        destroyLink(l);
                                                    }}
                                                    aria-label="削除"
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                )}
            </main>

            {showCategoryCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="absolute inset-0" onClick={() => setShowCategoryCreate(false)} />
                    <form
                        onSubmit={submitCategoryCreate}
                        className="relative w-full max-w-sm space-y-3 rounded-2xl bg-white p-6 shadow-xl"
                    >
                        <h3 className="font-bold text-gray-900">カテゴリーを作成</h3>
                        <input
                            value={categoryName}
                            onChange={(e) => setCategoryName(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                            autoFocus
                        />
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500"
                        >
                            作成
                        </button>
                    </form>
                </div>
            )}

            {editingCategory && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="absolute inset-0" onClick={() => setEditingCategory(null)} />
                    <form
                        onSubmit={submitCategoryEdit}
                        className="relative w-full max-w-sm space-y-3 rounded-2xl bg-white p-6 shadow-xl"
                    >
                        <h3 className="font-bold text-gray-900">カテゴリー名を変更</h3>
                        <input
                            value={categoryName}
                            onChange={(e) => setCategoryName(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                            autoFocus
                        />
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500"
                        >
                            保存
                        </button>
                    </form>
                </div>
            )}

            {showLinkCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="absolute inset-0" onClick={() => setShowLinkCreate(false)} />
                    <form
                        onSubmit={submitLinkCreate}
                        className="relative w-full max-w-sm space-y-3 rounded-2xl bg-white p-6 shadow-xl"
                    >
                        <h3 className="font-bold text-gray-900">リンクを追加</h3>
                        <input
                            value={linkTitle}
                            onChange={(e) => setLinkTitle(e.target.value)}
                            placeholder="タイトル"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                            autoFocus
                        />
                        <input
                            value={linkUrl}
                            onChange={(e) => setLinkUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500"
                        >
                            追加
                        </button>
                    </form>
                </div>
            )}

            {editingLink && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="absolute inset-0" onClick={() => setEditingLink(null)} />
                    <form
                        onSubmit={submitLinkEdit}
                        className="relative w-full max-w-sm space-y-3 rounded-2xl bg-white p-6 shadow-xl"
                    >
                        <h3 className="font-bold text-gray-900">リンクを編集</h3>
                        <input
                            value={linkTitle}
                            onChange={(e) => setLinkTitle(e.target.value)}
                            placeholder="タイトル"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                            autoFocus
                        />
                        <input
                            value={linkUrl}
                            onChange={(e) => setLinkUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500"
                        >
                            保存
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
