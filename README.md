# B-PLUM-Portfolio

个人静态作品集，使用 React、TypeScript、Vite 和 Tailwind CSS 构建。

## 本地开发

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm run dev
```

## 检查与构建

```bash
npm run lint
npm run test -- --run
npm run build
```

生产文件会输出到 `dist/`。

## 添加项目

1. 在 `src/content/projects/` 添加一个 Markdown 正文文件。
2. 在 `src/data/projects.ts` 添加对应的类型化项目元数据和正文导入。
3. 将封面放入 `public/images/`，或使用稳定的远程图片 URL。
4. `status` 为 `published` 时会显示详情页入口；`coming-soon` 不会显示无效外链。

## Netlify 部署

仓库已包含 `netlify.toml` 和 `public/_redirects`：

- Build command: `npm run build`
- Publish directory: `dist`

连接 GitHub 后 Netlify 会自动构建；也可以执行构建后手动上传 `dist/`。

## License

This project is released under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) and is intended for noncommercial use only.

Some interface and code elements were assisted by Figma Make and then reviewed, arranged, and modified by the author. Figma Make may incorporate third-party fonts, images, or code packages. The license applies only to original code, writing, and design modifications that the author owns or is authorized to license. Third-party materials are excluded and remain under their respective licenses.

## Commercial use

Commercial use, paid redistribution, brand campaigns, and client work require separate written permission. Contact the author through [https://b-plum.com/](https://b-plum.com/).

商业使用、付费再分发、品牌活动或客户项目需要另行获得书面授权，请通过 [https://b-plum.com/](https://b-plum.com/) 联系作者。

## 叙流官网草稿（2026-11-25）

叙流介绍使用现有作品页与时间伙伴相同的五段结构；隐私和支持页面复用时间伙伴样式，仅提供简体中文。官网切换到其他语言时，叙流内容回退为中文，其他项目仍使用原有翻译。

本地预览入口：`/zh/projects/storyflow`、`/storyflow/privacy/`、`/storyflow/support/`。2026-11-27 已准备发布：名称、副标题及介绍使用用户确认原文，画廊保留五张实际截图，支持及隐私页移除草稿标记。应用尚未上架，不提供商店下载链接。部署结果需单独核对，源码准备完成不代表已公开。

2026-11-28：叙流介绍与支持页改为长期使用说明，统一基本创作与多篇付费解锁的表述，不展示上架准备状态。
