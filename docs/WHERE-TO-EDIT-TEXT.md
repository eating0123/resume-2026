# 文字内容修改指南

改导航栏、区块标题、页脚等**界面文案**，以及简历/经历/项目等**具体内容**，请按下面位置修改。

---

## 一、导航栏 + 各区块标题 + 页脚（中英双语）

**文件：`src/data/i18n.ts`**

这里控制**导航链接文字**、**每个 section 的标题**、**首页 Hero 文案**、**简历区块的小标题**、**页脚版权**等。改一处即可同时生效于中文站和英文站。

| 用途 | 英文 (en) | 中文 (zh) | 在 i18n 里的路径 |
|------|------------|-----------|------------------|
| 导航 - 首页 | Home | 首页 | `nav.hero` |
| 导航 - 简历 | Resume | 简历 | `nav.resume` |
| 导航 - 经历 | Experience | 工作经历 | `nav.experience` |
| 导航 - 项目 | Projects | 项目 | `nav.projects` |
| 导航栏左侧姓名 | 与 Hero 姓名一致 | 与 Hero 姓名一致 | `hero.name`（和首页名字共用） |
| 首页 - 姓名 | Wang Yiting | 王怡婷 | `hero.name` |
| 首页 - 一句话介绍 | ... | ... | `hero.slogan` |
| 首页 - 个人简介 | ... | ... | `hero.bio` |
| 首页 - 「最新尝试」标题 | Latest Try | 最新尝试 | `hero.latestTry` |
| 简历 - 区块标题 | Resume | 简历 | `resume.title` |
| 简历 - 「下载 PDF」按钮 | Download PDF | 下载 PDF | `resume.downloadPdf` |
| 简历 - 教育/技能/荣誉等小标题 | Education, Skills... | 教育背景、核心技能... | `resume.education` 等 |
| 经历 - 区块标题 | Experience | 工作经历 | `experience.title` |
| 项目 - 区块标题 | Projects | 项目 / 新尝试 | `projects.title` |
| 页脚版权 | © {year} ... | © {year} ... | `footer.copy` |

之后若增加新文案，也在 `i18n.ts` 里为 `en` 和 `zh` 各加一段即可。

---

## 二、简历正文内容（教育、技能、荣誉、校园经历等）

**文件：`src/content/resume/main.md`**

- 用 Markdown 写，顶部是 frontmatter（YAML）。
- 这里改的是**简历区块里具体内容**：学校、专业、技能列表、荣誉、校园经历等。
- 区块标题（如「教育背景」「核心技能」）仍在 **`src/data/i18n.ts`** 的 `resume.*` 里改。

---

## 三、工作经历条目（公司、时间、摘要、详情）

**目录：`src/content/experience/`**

- 每个工作一条 Markdown：如 `tencent.md`、`keep.md`。
- 每条里有：公司、职位、时间、`summary`/`summaryEn`、正文（情境/任务/行动等）。
- 新增经历：在该目录下新建 `xxx.md`，并在 frontmatter 里设置 `order` 控制顺序。
- 「工作经历」这个**区块标题**在 **`src/data/i18n.ts`** 的 `experience.title` 改。

---

## 四、项目条目（标题、描述、封面等）

**目录：`src/content/projects/`**

- 每个项目一个 Markdown：如 `ai-customer-service.md`、`weixin-public.md`。
- 每条里有：标题、描述、封面图、标签、是否 featured 等。
- 新增项目：在该目录下新建 `xxx.md`，并设置 `order`。
- 「项目」这个**区块标题**在 **`src/data/i18n.ts`** 的 `projects.title` 改。

### 「最新尝试」怎么改、怎么加？

首页「最新尝试」里的内容**就是下面「项目」区块里的项目**，只是多了一个开关：

- 在**某个项目的 .md 文件**顶部 frontmatter 里加上或改成 **`featured: true`**，这个项目就会出现在首页「最新尝试」里。
- **`order` 数字越大，在「最新尝试」里排得越靠前**（和项目区块的排序一致）。
- 可以有多个项目都设 `featured: true`，首页会按 `order` 从大到小列出这些项目，每个一行，点进去是该项目详情页。

**示例**（在 `src/content/projects/某项目.md` 里）：

```yaml
title: 我的项目
titleZh: 我的项目
description: 简短描述
featured: true   # 设为 true 就会出现在首页「最新尝试」
order: 1
```

- 想**从「最新尝试」里去掉**某个项目：把该项目的 `featured` 改成 `false` 或删掉这一行。
- 「最新尝试」这四个字的文案在 **`src/data/i18n.ts`** 的 `hero.latestTry`（中文「最新尝试」/ 英文「Latest Try」）。

---

## 总结对照表

| 你想改的是… | 去这里改 |
|-------------|----------|
| 导航栏链接文字（首页/简历/经历/项目） | `src/data/i18n.ts` → `nav` |
| 导航栏左侧名字 + 首页姓名/简介/标语 | `src/data/i18n.ts` → `hero` |
| 各区块大标题（简历/经历/项目）+ 按钮/页脚 | `src/data/i18n.ts` → `resume` / `experience` / `projects` / `footer` |
| 简历里的教育、技能、荣誉、校园经历等正文 | `src/content/resume/main.md` |
| 工作经历每条内容（公司、时间、摘要、详情） | `src/content/experience/*.md` |
| 项目每条内容（标题、描述、封面、标签） | `src/content/projects/*.md` |

改完后保存，刷新页面即可看到效果（若在跑 `npm run dev` 会自动刷新）。
