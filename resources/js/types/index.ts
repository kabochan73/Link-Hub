export type CategoryListItem = {
    id: number;
    name: string;
};

export type LinkItem = {
    id: number;
    title: string;
    url: string;
};

export type CategoryWithLinks = CategoryListItem & {
    links: LinkItem[];
};
