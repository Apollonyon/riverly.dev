# astro-koharu

### TODO English translation
- [x] Add UI Translation
- [ ] Translate all documentation
- [ ] Translate Koharu tool
- [x] Translate README.md
![](https://r2.cosine.ren/i/2026/01/94383107ba4586f773938ed4dae34ff1.webp)

A cute / anime-style / pink-blue themed blog template with excellent performance, perfect for ACG, frontend, and journal-style personal sites.

> The name is inspired by "Koharubiyori" (小春日和), which refers to the warm, spring-like sunny days that persist from late autumn to early winter, also known as "Indian Summer" in English.

The overall design is inspired by the Hexo [Shoka](https://shoka.lostyu.me/computer-science/note/theme-shoka-doc/) theme, built with a modern tech stack to create your personal blog.

This repository has been cleaned up as an example repository. The theme developer's blog can be found at https://blog.cosine.ren/. If you like it, feel free to star ～

Continuously iterating

- Built on **Astro**, static output, fast loading
- Cute / anime-style / pink-blue color scheme, suitable for ACG, frontend, and journal-style personal sites
- Supports multiple categories and tags without forcing complex information architecture
- Minimizes performance overhead as much as possible
- Implements backend-free full-site search using pagefind
- LQIP (Low Quality Image Placeholder) displays gradient placeholders before images load

![Demo Image 1](https://r2.cosine.ren/i/2025/12/417b098dffce2ced9c0ff6009e5213df.gif)

[Excellent Performance](https://pagespeed.web.dev/analysis/https-blog-cosine-ren/w6qzrwbp9b?hl=zh-cn&form_factor=desktop): The goal is all-green scores on PC, but with feature iterations, repeated checks are inevitable!

![Performance Optimization](https://r2.cosine.ren/i/2025/12/e93f40c340a626c4ab72212a84cf6d5d.webp)

You can provide [feedback](https://cos.featurebase.app/) and view the roadmap here. Of course, you're more welcome to submit issues in the issue section. However, this is a personal project after all, so feel free to fork it if you like.

![](https://r2.cosine.ren/i/2026/01/f1c239b4adf7771f10b954c389d87a74.webp)
![](https://r2.cosine.ren/i/2026/01/c962f82503abf68eb1f21b835873f241.webp)

## Deployment

### One-Click Deploy with Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/cosZone/astro-koharu&project-name=astro-koharu&repository-name=astro-koharu)

### Docker Deployment

You can also run a container with Nginx via docker / docker-compose:

1. Edit `config/site.yaml` to configure the `comment.remark42` and `analytics.umami` sections.
2. Run `./docker/rebuild.sh`, the script will automatically stop old containers and rebuild/restart.

> To customize environment file location or skip `docker compose down`, set `ENV_FILE=/path/to/.env` or `SKIP_DOWN=true` when running the script.

To manually run Compose, execute in the repository root directory:

```bash
docker compose --env-file ./.env -f docker/docker-compose.yml up -d --build
```

### Local Development

1. Clone the project locally

```bash
git clone https://github.com/cosZone/astro-koharu
```

2. Enter the project directory and install dependencies

```bash
cd astro-koharu
pnpm i
```

3. Start the project

```bash
pnpm dev
```

## Features

- Based on Astro 5.x, static site generation, excellent performance
- Elegant dark/light theme switching
- Backend-free full-site search based on Pagefind
- **Switchable Comment System**: Supports Waline (recommended), Giscus, and Remark42 comment components with one-click switching in config, theme auto-follows
- Complete Markdown enhancements (GFM, code highlighting, auto TOC, Mermaid diagrams, Infographic)
- Flexible multi-level category and tag system
- [Toggleable] Multi-series article support (weekly, book excerpts, and other custom series with custom URL slugs)
  > 💡 **Note**: featuredSeries is suitable for categories with many articles, separating them from the homepage main list to avoid flooding. Only the latest article in a series is highlighted on the homepage, others are accessed through the series-specific page, but still displayed normally in archives, categories, tags, etc.
- Responsive design
- Draft and pinned post functionality
- Reading progress bar and reading time estimation
- Smart TOC navigation with CSS counter auto-numbering (can be disabled per article)
- Mobile article reading header (shows current section title, circular reading progress, expandable TOC)
- Friend links system and archive page
- RSS feed support
- LQIP support: displays gradient placeholders before images load, enhancing visual experience
- [Toggleable] Smart article recommendation system based on semantic similarity, using [transformers.js](https://huggingface.co/docs/transformers.js) to generate article embedding vectors locally and calculate semantic similarity between articles
- [Toggleable] AI automatic summary generation
- [Toggleable] Christmas Special: includes snowflakes, Christmas colors, Santa hat decorations, light string decorations and other festive effects
- Backend-free site announcement system: manage announcements via config file, supports time control, multiple announcement stacking, custom colors, hover-to-read
- Styled [RSS](https://blog.cosine.ren/rss.xml) feed links
- **Koharu CLI**: Interactive command-line tool supporting backup/restore, content generation, and backup management

## Koharu CLI

The blog comes with an interactive CLI tool for easy blog management:

```bash
pnpm koharu              # Interactive main menu
pnpm koharu new          # Create new content (post/friend link)
pnpm koharu backup       # Backup blog content and config
pnpm koharu restore      # Restore from backup
pnpm koharu update       # Update theme
pnpm koharu generate     # Generate content assets (LQIP, similarities, AI summaries)
pnpm koharu clean        # Clean old backups
pnpm koharu list         # View all backups
```

### Create New Content

Quickly create blog posts and friend links:

```bash
# Interactive selection of creation type
pnpm koharu new

# Or specify type directly
pnpm koharu new post     # Create new blog post (interactive input for title, category, tags, etc.)
pnpm koharu new friend   # Create new friend link (auto-appends to config/site.yaml)
```

**New Post Features**:

- Auto-generate pinyin slug
- Select from existing categories
- Support multiple tags
- Check for duplicate files
- Auto-create frontmatter

**New Friend Link Features**:

- Interactive input for friend site information
- Auto-append to config file
- Preserve YAML format and comments

### Backup and Restore

Before updating the theme, use CLI to backup your personal content:

```bash
# Basic backup (blog posts, config, avatar, .env)
pnpm koharu backup

# Full backup (includes all images and generated assets)
pnpm koharu backup --full

# Restore latest backup
pnpm koharu restore --latest

# Preview files to be restored (dry run, doesn't actually restore)
pnpm koharu restore --dry-run
```

### Update Theme

Use CLI to automatically update theme (auto backup → pull → merge → install dependencies):

```bash
# Complete update process (backs up by default)
pnpm koharu update

# Check for updates only
pnpm koharu update --check

# Update without backup
pnpm koharu update --skip-backup

# Update to specific version
pnpm koharu update --tag v2.1.0

# Use rebase mode (rewrites history, forces backup)
pnpm koharu update --rebase

# Preview rebase operation (dry run)
pnpm koharu update --rebase --dry-run
```

> **💡 Update Note:** By default uses **squash merge** to update, compressing all upstream commits into a single commit, keeping your commit history clean and linear.

### Content Generation

```bash
# Interactive selection of generation type
pnpm koharu generate

# Or specify type directly
pnpm koharu generate lqips        # Generate LQIP image placeholders
pnpm koharu generate similarities # Generate similarity vectors
pnpm koharu generate summaries    # Generate AI summaries
pnpm koharu generate all          # Generate all
```

## Configuration

Blog configuration is unified using the **`config/site.yaml`** file, including:

- Site basic information (title, subtitle, author, etc.)
- Social media links
- Navigation menu
- Featured categories and weekly configuration
- Category mapping (Chinese category names → URL slugs)
- Friend links list
- Announcement system
- **Comment System** (Waline / Giscus / Remark42, Waline recommended)
- Analytics (Umami)
- Christmas Special toggle

Please refer to the documentation for detailed configuration instructions.

### Comment System Switching

Switch comment systems with one click via the `comment.provider` field in `config/site.yaml`:

```yaml
comment:
  provider: waline # 'waline' | 'giscus' | 'remark42' | 'none'
  waline:
    serverURL: https://your-waline-server.vercel.app
    # ... other configs
```

**Waline is Recommended**: Easy self-deployment, feature-rich (Markdown, emojis, email notifications), includes page view statistics. For detailed configuration, refer to the [Complete Usage Guide](/src/content/blog/tools/astro-koharu-guide.md#如何添加评论功能).

## Documentation

- **[Quick Start](./GETTING-STARTED.md)** - Launch your blog
- **[Update Theme](./GETTING-STARTED.md#7-更新主题)** - How to safely update to new versions
- **[Complete Usage Guide](./src/content/blog/tools/astro-koharu-guide.md)** - Detailed configuration and usage for all features

## Feature Showcase Images

- Displays gradient placeholders before images load, enhancing visual experience - [Introduction Article](https://blog.cosine.ren/post/astro-lqip-implementation)
  ![LQIP](https://r2.cosine.ren/i/2025/12/40e44c8ac166183d5f823d7aa81fa792.webp)
- Smooth dark mode switching theme transition animation using view-transition.
  ![Theme Transition Animation](https://r2.cosine.ren/i/2025/12/418c7602ce115660bed9db66739370d5.gif)
- Markdown Enhancement - Link Embedding Feature - [Example](https://blog.cosine.ren/post/my-claude-code-record-2)
  ![Link Embedding Feature](https://r2.cosine.ren/i/2026/01/6804aa167fd4cf7022a9b511d52017ce.webp)
- Markdown Enhancement - Create various beautiful infographics using [@antv/infographic](https://github.com/antvis/Infographic).
  [Infographic Guide](https://koharu.cosine.ren/post/infographic-guide)
  ![Infographic Syntax](https://r2.cosine.ren/i/2026/01/581893e18557bcb837177cb2d6fb7af7.webp)
- Styled RSS feed links - [Example](https://blog.cosine.ren/rss.xml)
  ![RSS Feed Link](https://r2.cosine.ren/i/2026/01/4476f67d1acea2e0991cc70d1d3cf6a1.webp)
- Announcement System
  ![Announcement System](https://r2.cosine.ren/i/2026/01/a4660955f52438b3cc2d21bdc931bbd4.gif)

## Blogs Using This Theme

> Following [Paper Deer's Blog](https://github.com/L33Z22L11/blog-v3), I've also created a section for who's using my theme.\
> Welcome to join QQ group 598022684 for discussion, or chat in the comments section of my [Frontend Channel](https://t.me/cosine_front_end).

| Blog Name                                     | Author     | Repository                                                      | Features or Notes                                            |
| --------------------------------------------- | ---------- | --------------------------------------------------------------- | ------------------------------------------------------------ |
| **[Cosine's Blog](http://blog.cosine.ren/)** | **cosine** | [cosZone/astro-koharu](https://github.com/cosZone/astro-koharu) | This theme                                                   |
| [Snowflake's Blog](https://xhblog.top/)       | XueHua-s   | [XueHua-s/astro-snow](https://github.com/XueHua-s/astro-snow)   | Simplified many features, added a start page                 |

## 🙏 Acknowledgments

Using the font [ChillRound Regular](https://chinese-font.netlify.app/zh-cn/fonts/hcqyt/ChillRoundFRegular)

Thanks to the following projects for inspiration and reference in the development of astro-koharu:

- [mx-space](https://github.com/mx-space)
- [Hexo Theme Shoka](https://shoka.lostyu.me/computer-science/note/theme-shoka-doc/)
- [waterwater.moe](https://github.com/lawvs/lawvs.github.io)
- [yfi.moe](https://github.com/yy4382/yfi.moe)
- [4ark.me](https://github.com/gd4Ark/gd4Ark.github.io)
- [Paper Deer's Fishing Spot](https://blog.zhilu.site/)

...

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=cosZone/astro-koharu&type=date&legend=top-left)](https://www.star-history.com/#cosZone/astro-koharu&type=date&legend=top-left)

## License

GNU Affero General Public License version 3 (AGPL-3.0)
