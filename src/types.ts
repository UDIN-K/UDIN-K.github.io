
export enum ProjectCategory {
    AI = 'AI / Machine Learning',
    WEB = 'Web Development',
    DESIGN = 'UI/UX Design',
    GAME = 'Game Development'
}

export interface Project {
    id: string;
    title: string;
    description: string;
    category: ProjectCategory;
    imageUrl: string;
    link?: string;
    techStack: string[];
}

export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    imageUrl: string;
    verifyLink?: string;
    description?: string;
}
