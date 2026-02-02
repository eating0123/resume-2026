import { defineCollection, z } from 'astro:content';

/**
 * 工作经历 (Experience) - 时间轴条目
 * 中文用 title / company / tags，英文用 titleEn / companyEn / tagsEn（可选）
 */
const experienceSchema = z.object({
  title: z.string(),
  company: z.string(),
  titleEn: z.string().optional(),
  companyEn: z.string().optional(),
  location: z.string().optional(),
  startDate: z.string(),
  endDate: z.string().or(z.literal('Present')).or(z.literal('至今')),
  /** One-sentence highlight shown in the card when collapsed */
  summary: z.string().optional(),
  summaryEn: z.string().optional(),
  tags: z.array(z.string()).optional(),
  tagsEn: z.array(z.string()).optional(),
  /** Bullet-point details (CN). Rendered when present instead of body. */
  details: z.array(z.string()).optional(),
  detailsEn: z.array(z.string()).optional(),
  /** Optional featured project box: title, period, items (CN). */
  projectHighlight: z
    .object({
      title: z.string(),
      period: z.string().optional(),
      items: z.array(z.string()),
    })
    .optional(),
  /** Optional featured project box (EN). */
  projectHighlightEn: z
    .object({
      title: z.string(),
      period: z.string().optional(),
      items: z.array(z.string()),
    })
    .optional(),
  order: z.number().optional(),
});

export const experienceCollection = defineCollection({
  type: 'content',
  schema: experienceSchema,
});

/**
 * 项目 (Projects) - 作品/新尝试
 */
const projectsSchema = z.object({
  title: z.string(),
  titleZh: z.string().optional(),
  description: z.string().optional(),
  descriptionZh: z.string().optional(),
  cover: z.string().optional(), // 封面图路径，如 /images/project-cover.jpg
  coverAlt: z.string().optional(),
  tags: z.array(z.string()).optional(),
  date: z.string().optional(),
  featured: z.boolean().optional(), // 是否在 Hero「最新尝试」中高亮
  /** Bullet-point details (CN/EN). Rendered on project detail page when present. */
  details: z.array(z.string()).optional(),
  detailsZh: z.array(z.string()).optional(),
  detailsEn: z.array(z.string()).optional(),
  /** Optional video: src (required), cover (poster) optional. */
  video: z
    .object({
      src: z.string(),
      cover: z.string().optional(),
    })
    .optional(),
  /** Optional link buttons: label, url, icon (e.g. github | globe | rocket). */
  links: z
    .array(
      z.object({
        label: z.string(),
        url: z.string(),
        icon: z.string(),
      })
    )
    .optional(),
  /** Optional highlight box on project page (CN). */
  projectHighlight: z
    .object({
      title: z.string(),
      items: z.array(z.string()),
    })
    .optional(),
  /** Optional highlight box (EN). */
  projectHighlightEn: z
    .object({
      title: z.string(),
      items: z.array(z.string()),
    })
    .optional(),
  order: z.number().optional(),
});

export const projectsCollection = defineCollection({
  type: 'content',
  schema: projectsSchema,
});

/**
 * 简历 (Resume) - 教育背景、核心技能等（可拆成多条或一条）
 * 此处采用「单条简历」结构：一条 Markdown 对应整份简历页的补充说明；
 * 教育、技能等可在 frontmatter 中结构化，正文为补充内容。
 */
/**
 * 简历：中文用原字段，英文用 *En 可选字段；en 时优先显示 *En，无则回退到原字段。
 */
const resumeSchema = z.object({
  title: z.string(),
  titleEn: z.string().optional(),
  education: z
    .array(
      z.object({
        degree: z.string(),
        school: z.string(),
        period: z.string(),
        description: z.string().optional(),
        degreeEn: z.string().optional(),
        schoolEn: z.string().optional(),
        periodEn: z.string().optional(),
        descriptionEn: z.string().optional(),
      })
    )
    .optional(),
  skills: z
    .array(
      z.object({
        category: z.string(),
        items: z.array(z.string()),
        categoryEn: z.string().optional(),
        itemsEn: z.array(z.string()).optional(),
      })
    )
    .optional(),
  honors: z
    .array(
      z.object({
        name: z.string(),
        year: z.string(),
        nameEn: z.string().optional(),
        yearEn: z.string().optional(),
      })
    )
    .optional(),
  campus_experience: z
    .array(
      z.object({
        role: z.string(),
        organization: z.string(),
        description: z.string(),
        roleEn: z.string().optional(),
        organizationEn: z.string().optional(),
        descriptionEn: z.string().optional(),
      })
    )
    .optional(),
  order: z.number().optional(),
});

export const resumeCollection = defineCollection({
  type: 'content',
  schema: resumeSchema,
});

// 导出为 collections 供 Astro 使用
export const collections = {
  experience: experienceCollection,
  projects: projectsCollection,
  resume: resumeCollection,
};
