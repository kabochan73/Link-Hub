import type { ReactNode } from 'react';
import Sidebar from '../Components/Sidebar/Sidebar';
import type { CategoryListItem } from '../types';

type Props = {
    categories: CategoryListItem[];
    currentCategoryId?: number;
    onCreateCategory: () => void;
    onEditCategory: (category: CategoryListItem) => void;
    onDeleteCategory: (category: CategoryListItem) => void;
    children: ReactNode;
};

export default function AuthenticatedLayout({
    categories,
    currentCategoryId,
    onCreateCategory,
    onEditCategory,
    onDeleteCategory,
    children,
}: Props) {
    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar
                categories={categories}
                currentCategoryId={currentCategoryId}
                onCreateClick={onCreateCategory}
                onEditClick={onEditCategory}
                onDeleteClick={onDeleteCategory}
            />
            <main className="flex-1 p-8">{children}</main>
        </div>
    );
}
