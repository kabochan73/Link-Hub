import { router } from '@inertiajs/react';
import { useState } from 'react';
import CategoryFormModal from '../../Components/Sidebar/CategoryFormModal';
import LinkCard from '../../Components/Links/LinkCard';
import LinkFormModal from '../../Components/Links/LinkFormModal';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import type { CategoryListItem, CategoryWithLinks, LinkItem } from '../../types';

type Props = {
    categories: CategoryListItem[];
    category: CategoryWithLinks | null;
};

type CategoryModalState = { mode: 'create' } | { mode: 'edit'; category: CategoryListItem } | null;

type LinkModalState = { mode: 'create' } | { mode: 'edit'; link: LinkItem } | null;

export default function Show({ categories, category }: Props) {
    const [categoryModal, setCategoryModal] = useState<CategoryModalState>(null);
    const [linkModal, setLinkModal] = useState<LinkModalState>(null);

    const destroyCategory = (c: CategoryListItem) => {
        if (confirm(`「${c.name}」を削除しますか?`)) {
            router.delete(`/categories/${c.id}`);
        }
    };

    const destroyLink = (l: LinkItem) => {
        if (confirm(`「${l.title}」を削除しますか?`)) {
            router.delete(`/links/${l.id}`);
        }
    };

    return (
        <AuthenticatedLayout
            categories={categories}
            currentCategoryId={category?.id}
            onCreateCategory={() => setCategoryModal({ mode: 'create' })}
            onEditCategory={(c) => setCategoryModal({ mode: 'edit', category: c })}
            onDeleteCategory={destroyCategory}
        >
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
                            onClick={() => setLinkModal({ mode: 'create' })}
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
                                <LinkCard
                                    key={l.id}
                                    link={l}
                                    onEdit={(link) => setLinkModal({ mode: 'edit', link })}
                                    onDelete={destroyLink}
                                />
                            ))}
                        </ul>
                    )}
                </>
            )}

            {categoryModal?.mode === 'create' && (
                <CategoryFormModal mode="create" onClose={() => setCategoryModal(null)} />
            )}
            {categoryModal?.mode === 'edit' && (
                <CategoryFormModal
                    mode="edit"
                    category={categoryModal.category}
                    onClose={() => setCategoryModal(null)}
                />
            )}

            {linkModal?.mode === 'create' && category && (
                <LinkFormModal mode="create" categoryId={category.id} onClose={() => setLinkModal(null)} />
            )}
            {linkModal?.mode === 'edit' && (
                <LinkFormModal mode="edit" link={linkModal.link} onClose={() => setLinkModal(null)} />
            )}
        </AuthenticatedLayout>
    );
}
