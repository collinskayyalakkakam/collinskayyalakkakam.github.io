import { getCollection } from 'astro:content';

export const categories = [
  { id: 'research', title: 'Featured Research' },
  { id: 'robotics', title: 'Robotics and Autonomous Systems' },
  { id: 'vision', title: 'Computer Vision and Applied AI' },
  { id: 'collaboration', title: 'Collaborative Engineering' },
  { id: 'development', title: 'Current Development Projects' },
] as const;

export async function listProjects() {
  const projects = await getCollection('projects', ({ data }) =>
    data.visibility === 'listed' ||
    (data.visibility === 'local-review' && import.meta.env.PORTFOLIO_LOCAL_REVIEW === true),
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
}
