# 内容可编辑型个人品牌网站

这是一个使用 Next.js、TypeScript 和 Tailwind CSS 构建的个人品牌网站。所有页面文字内容统一维护在 `src/data/profile.ts`，后续更新履历、技能、项目和联系方式时只需要修改这个文件。

## 运行

```bash
pnpm install
pnpm dev
```

浏览器打开 `http://localhost:3000`。

如果你本机习惯使用 npm，也可以执行 `npm install` 和 `npm run dev`。

## 内容维护

- 修改 `src/data/profile.ts`：更新导航、个人介绍、技能、经历、项目、简历摘要和联系方式。
- 放置头像：将个人头像文件保存为 `public/avatar.jpg`。
- 放置 PDF 简历：将 PDF 文件保存为 `public/resume.pdf`。
- 放置简历预览图：将 PDF 页面图片保存到 `public/resume-pages/`，并在 `profile.ts` 的 `resume.pages` 中填写路径。
- 放置项目图片：将项目图片保存到 `public/projects/`，并在 `profile.ts` 的 `projects.items[].image` 中填写路径。
