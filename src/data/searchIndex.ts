import { getCollection } from 'astro:content';

/** 简单去除 Markdown 符号，用于摘要 */
function stripMarkdown(raw: string, maxLen = 150): string {
  const text = raw
    .replace(/^#+\s*/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^[-*]\s/gm, '')
    .replace(/\n+/g, ' ')
    .trim();
  return text.length > maxLen ? text.slice(0, maxLen) + '…' : text;
}

export interface SearchIndexItem {
  type: 'experience' | 'project' | 'resume';
  slug: string;
  titleEn: string;
  titleZh: string;
  snippetEn: string;
  snippetZh: string;
  urlEn: string;
  urlZh: string;
  typeLabelEn: string;
  typeLabelZh: string;
}

export async function buildSearchIndex(): Promise<SearchIndexItem[]> {
  const items: SearchIndexItem[] = [];

  const experiences = await getCollection('experience');
  for (const exp of experiences) {
    const snippet = stripMarkdown(exp.body ?? '');
    items.push({
      type: 'experience',
      slug: exp.slug,
      titleEn: `${exp.data.title} · ${exp.data.company}`,
      titleZh: `${exp.data.title} · ${exp.data.company}`,
      snippetEn: snippet,
      snippetZh: snippet,
      urlEn: `/en/#exp-${exp.slug}`,
      urlZh: `/zh/#exp-${exp.slug}`,
      typeLabelEn: 'Experience',
      typeLabelZh: '工作经历',
    });
  }

  const projects = await getCollection('projects');
  for (const proj of projects) {
    const titleEn = proj.data.title;
    const titleZh = proj.data.titleZh ?? proj.data.title;
    const snippetEn = proj.data.description ?? stripMarkdown(proj.body ?? '', 120);
    const snippetZh = proj.data.descriptionZh ?? proj.data.description ?? snippetEn;
    items.push({
      type: 'project',
      slug: proj.slug,
      titleEn,
      titleZh,
      snippetEn: typeof snippetEn === 'string' ? snippetEn : '',
      snippetZh: typeof snippetZh === 'string' ? snippetZh : snippetEn,
      urlEn: `/en/project/${proj.slug}`,
      urlZh: `/zh/project/${proj.slug}`,
      typeLabelEn: 'Project',
      typeLabelZh: '项目',
    });
  }

  const resumes = await getCollection('resume');
  for (const r of resumes) {
    const snippet = stripMarkdown(r.body ?? '');
    items.push({
      type: 'resume',
      slug: r.slug,
      titleEn: r.data.title,
      titleZh: r.data.title,
      snippetEn: snippet,
      snippetZh: snippet,
      urlEn: '/en/#resume',
      urlZh: '/zh/#resume',
      typeLabelEn: 'Resume',
      typeLabelZh: '简历',
    });
  }

  return items;
}
