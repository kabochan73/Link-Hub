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
    return (
        <div>
            <h1>Categories</h1>
            <ul>
                {categories.map((c) => (
                    <li key={c.id}>{c.name}</li>
                ))}
            </ul>

            {category && (
                <div>
                    <h2>{category.name}</h2>
                    <ul>
                        {category.links.map((l) => (
                            <li key={l.id}>
                                {l.title} - {l.url}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
