# 网站内容与多语言说明

## 为什么切到英文后，有的中文、有的英文？

网站有两类文案，**只有一类会随语言切换**：

| 类型 | 是否随语言切换 | 修改位置 |
|------|----------------|----------|
| **界面文案**（导航、板块标题、按钮、Hero 姓名/口号/简介等） | ✅ 会切换 | `src/data/i18n.ts` |
| **正文内容**（简历、工作经历、项目详情等） | ❌ 目前不会 | 各 Content 的 Markdown 文件 |

- **界面文案**：在 `src/data/i18n.ts` 里分别写了 `en` 和 `zh`，所以切到英文时，导航、板块标题、Hero 等会变成英文。
- **正文内容**：来自 `src/content/` 下的 Markdown（resume、experience、projects），**没有按语言区分**，组件是直接显示 Markdown 里的字段，所以会一直是你写的那种语言（目前是中文）。

因此会出现：**界面是英文 + 正文仍是中文** 的“中英混用”效果。

---

## 英文（及所有界面文案）改哪里？

**唯一入口：`src/data/i18n.ts`**

在这里改英文界面文案即可：

- **导航**：`translations.en.nav`（Home, Resume, Experience, Projects）
- **Hero**：`translations.en.hero`（name, slogan, bio, latestTry）
- **简历板块标题**：`translations.en.resume`（title, downloadPdf, education, skills, honors, campusExperience）
- **工作经历**：`translations.en.experience`（title, present）
- **项目**：`translations.en.projects`（title, viewDetail）
- **页脚**：`translations.en.footer.copy`

改这里的英文，只影响“界面用词”；**不会**改变简历正文、经历正文、项目正文的语言。

---

## 正文内容（简历、经历、项目）在哪里？

| 内容 | 文件位置 | 说明 |
|------|----------|------|
| 简历 | `src/content/resume/main.md` | 教育、技能、荣誉、校园经历等 frontmatter，无中英区分 |
| 工作经历 | `src/content/experience/*.md` | 每条经历一个 md，title/company/body 等，无中英区分 |
| 项目 | `src/content/projects/*.md` | 有 `title` / `titleZh`、`description` / `descriptionZh`，列表和详情会按当前语言选英文或中文 |

也就是说：

- **简历、工作经历**：Markdown 里只有一套文字，当前是你写的中文，所以切英文后仍是中文。
- **项目**：如果在 frontmatter 里填了英文的 `title`、`description`，切到英文时会显示英文；否则会回退到中文或现有字段。

---

## 正文如何支持中英切换？（已支持）

项目已对**简历**和**工作经历**增加可选英文字段，和项目（title / titleZh）一样：**在 Markdown 里加上对应的 `*En` 字段即可**。

### 简历 `src/content/resume/main.md`

- 顶层：`titleEn`（可选）
- **education** 每项：`degreeEn`, `schoolEn`, `periodEn`, `descriptionEn`（可选）
- **skills** 每项：`categoryEn`, `itemsEn`（数组，可选）
- **honors** 每项：`nameEn`, `yearEn`（可选）
- **campus_experience** 每项：`roleEn`, `organizationEn`, `descriptionEn`（可选）

英文版会优先用 `*En`，没有则用原字段。

### 工作经历 `src/content/experience/*.md`

- `titleEn`、`companyEn`（可选）
- `tagsEn`（字符串数组，可选）

示例：

```yaml
title: 产品经理
company: 腾讯
titleEn: Product Manager
companyEn: Tencent
tags: [产品规划, 用户增长]
tagsEn: [Product planning, User growth]
```

### 项目 `src/content/projects/*.md`（原有）

- `title` / `titleZh`、`description` / `descriptionZh` 已支持，无需改 schema。

---

## 小结

- **英文界面文案**：只改 `src/data/i18n.ts` 里的 `en` 即可。
- **为什么有的英文有的中文**：界面来自 i18n 会切换；正文来自 Content 的 Markdown，且简历/经历没有英文版字段，所以还是中文。项目有中英字段，所以可以部分英文。
- 若要让简历、经历在英文版也显示英文，需要在 schema 和对应组件里增加英文字段（或按语言拆文件），并按 `lang` 选择显示。
