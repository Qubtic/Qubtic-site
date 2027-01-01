import { getProjectsDb, type ProjectItem } from '@/lib/store';
import { realProjects, sampleProjectSlugs } from '@/data/realProjects';

/**
 * Projects shown on the public Work pages: the real ones from code, then anything else
 * added in the admin dashboard. A stored row with the same slug replaces the code entry.
 */
export async function getPublicProjects(): Promise<ProjectItem[]> {
  const stored = (await getProjectsDb()).filter((project) => !sampleProjectSlugs.has(project.slug));
  const builtIn = realProjects.map((project) => stored.find((item) => item.slug === project.slug) ?? project);
  const added = stored.filter((item) => !realProjects.some((project) => project.slug === item.slug));

  return [...builtIn, ...added];
}
