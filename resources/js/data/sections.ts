import { isProject, projects } from './projects';
import type { ProjectId } from './projects';

export type Section = ProjectId | 'about' | 'projects' | 'tools' | 'experience';
export type FolderId = Exclude<Section, 'projects'>;

export const menuItems = [
    ['about', 'Обо мне'],
    ['projects', 'Проекты'],
    ['tools', 'Стек'],
    ['experience', 'Опыт'],
] as const;

export const folders = {
    about: { name: 'Обо мне', rotation: -1.6, anchor: [0.117, 0.203] },
    'photo-guide': { name: 'Проект 1', rotation: -2.8, anchor: [0.767, 0.489] },
    boosting: { name: 'Проект 2', rotation: 3.2, anchor: [0.898, 0.185] },
    mare: { name: 'Проект 3', rotation: 2.0, anchor: [0.898, 0.789] },
    experience: { name: 'Опыт', rotation: 2.4, anchor: [0.278, 0.496] },
    tools: { name: 'Стек', rotation: 1.2, anchor: [0.131, 0.783] },
} satisfies Record<FolderId, { name: string; rotation: number; anchor: [number, number] }>;

const sectionLabels = {
    about: 'Обо мне',
    projects: 'Проекты',
    tools: 'Стек',
    experience: 'Опыт работы',
};

export function sectionLabel(section: Section): string {
    return isProject(section) ? projects[section].label : sectionLabels[section];
}

export function readSection(hash: string): Section | null {
    const value = hash.slice(1);
    if (isProject(value)) return value;
    return (
        (Object.keys(sectionLabels).find((key) => key === value) as keyof typeof sectionLabels | undefined) ?? null
    );
}
