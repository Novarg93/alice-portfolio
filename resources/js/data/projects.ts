export const projectIds = ['photo-guide', 'boosting', 'mare'] as const;
export type ProjectId = (typeof projectIds)[number];

type Project = {
    label: string;
    year: string;
    link: { url: string; label: 'Figma' | 'Website' };
    cover: string;
    cardCover?: string;
    reel: { src: string; poster: string };
    slides: string[];
};

export const projects: Record<ProjectId, Project> = {
    'photo-guide': {
        label: 'Фото-гид',
        year: '2026',
        link: {
            url: 'https://www.figma.com/design/x4GniYATM0qVlSArrqjNWV/%D0%A4%D0%BE%D1%82%D0%BE-%D0%B3%D0%B8%D0%B4?node-id=4815-8614&t=1tIFprWx6oUApM4x-1',
            label: 'Figma',
        },
        cover: '/images/photo-guide-cover.webp',
        cardCover: '/images/photo-guide-card.webp',
        reel: { src: '/videos/photo-guide.mp4?v=3', poster: '/images/photo-guide-poster.jpg' },
        slides: [
            '/images/photo-guide-slide-1.webp?v=3',
            '/images/photo-guide-slide-2.webp?v=3',
            '/images/photo-guide-slide-3.webp?v=3',
            '/images/photo-guide-slide-4.webp?v=3',
        ],
    },
    boosting: {
        label: 'Boosting Platform',
        year: '2025',
        link: {
            url: 'https://www.figma.com/design/Zt61btrtfg3lLlX8qMFmty/Boosting-Shop?node-id=0-1&t=6rSsnM94UxJY39WX-1',
            label: 'Figma',
        },
        cover: '/images/boosting-cover.webp',
        reel: { src: '/videos/boosting.mp4?v=3', poster: '/images/boosting-poster.jpg?v=3' },
        slides: ['/images/boosting-slide-1.jpg', '/images/boosting-slide-2.jpg'],
    },
    mare: {
        label: 'MARÉ Seafood',
        year: '2026',
        link: {
            url: 'https://mareseafood.netlify.app',
            label: 'Website',
        },
        cover: '/images/mare-cover.webp',
        reel: { src: '/videos/mare.mp4?v=3', poster: '/images/mare-poster.jpg' },
        slides: [
            '/images/mare-cover.webp',
            '/images/mare-slide-2.webp?v=2',
            '/images/mare-slide-3.webp?v=2',
            '/images/mare-slide-4.webp?v=2',
            '/images/mare-slide-5.webp?v=2',
        ],
    },
};

export function isProject(id: string | null): id is ProjectId {
    return projectIds.some((project) => project === id);
}
