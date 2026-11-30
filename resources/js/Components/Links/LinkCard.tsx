import { Pencil, Trash2 } from 'lucide-react';
import type { LinkItem } from '../../types';

type Props = {
    link: LinkItem;
    onEdit: (link: LinkItem) => void;
    onDelete: (link: LinkItem) => void;
};

export default function LinkCard({ link, onEdit, onDelete }: Props) {
    return (
        <li>
            <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md"
            >
                <div className="min-w-0">
                    <p className="pb-2 text-xl font-bold text-gray-900">{link.title}</p>
                    <p className="truncate text-sm text-blue-600">{link.url}</p>
                </div>
                <span className="hidden gap-1 group-hover:flex">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            onEdit(link);
                        }}
                        aria-label="編集"
                    >
                        <Pencil className="size-4" />
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            onDelete(link);
                        }}
                        aria-label="削除"
                    >
                        <Trash2 className="size-4" />
                    </button>
                </span>
            </a>
        </li>
    );
}
