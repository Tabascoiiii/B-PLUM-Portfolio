import type { Locale } from "../i18n";
import type { Project } from "../types/project";

export const projects: Project[] = [
{
  "slug": "storyflow",
  "year": "2026",
  "status": "release-preparation",
  "technologies": [
    "Swift",
    "SwiftUI",
    "AppKit",
    "SQLite",
    "StoreKit 2"
  ],
  "platform": "macOS 14+ · Apple silicon",
  "coverImage": {
    "src": "/images/storyflow/app-icon.png",
    "fit": "contain"
  },
  "supportUrl": "/storyflow/support/",
  "privacyPolicyUrl": "/storyflow/privacy/",
  "featured": true,
  "locales": {
    "zh": {
      "title": "叙流 - 可视化小说创作工作台",
      "category": "桌面应用",
      "summary": "从碎片化灵感到完整故事，构建人物、世界观与写作大纲",
      "coverImage": {
        "alt": "叙流应用图标",
        "caption": "叙流 · Mac 小说创作工作台"
      },
      "sections": [
        {
          "id": "context",
          "title": "关于叙流",
          "content": "叙流是一款面向小说创作者的 Mac 应用。从记录零散灵感、整理人物与世界观，到规划大纲和撰写正文。旨在在同一个工作台里逐步展开故事而不被打断思绪。"
        },
        {
          "id": "contribution",
          "title": "灵感与写作",
          "content": "随时记录零散的情节和想法，旨在减少记录灵感的同时所需操作，在构思的时候尽可能靠近心流状态。在记录的同时整理人物与世界观资料，与灵感内容进行关联。也可自行在灵感块中加入标签。根据标签来整理创作的灵感。创作的灵感加入章节。一边查看参考的同时可展开正文。"
        },
        {
          "id": "decisions",
          "title": "保存与整理",
          "content": "创作内容保存在 Mac 本地，支持自动保存、独立备份与恢复，以及 TXT 正文导出。人物和地点资料可以关联到文字，修改资料名称不会改写原文。"
        },
        {
          "id": "implementation",
          "title": "本地使用",
          "content": "应用无需注册账号，不设稿件服务器或应用内云同步。购买由 Apple 处理，首次购买和恢复购买需要联网。"
        },
        {
          "id": "outcome",
          "title": "当前进度",
          "content": "应用正在准备上架 Mac App Store，尚未开放下载。计划支持 macOS 14 及以上的 Apple 芯片 Mac，兼容性测试尚未全部完成。\n\n免费版可保留一篇活动文章，多篇文章通过一次购买解锁。美国区基准价为 US$9.99，其他地区以商店显示为准。保存、备份和导出免费。"
        }
      ],
      "gallery": [
        {
          "alt": "在画板上记下灵感",
          "caption": "在画板上记下灵感"
        },
        {
          "alt": "给人物关联资料",
          "caption": "给人物关联资料"
        },
        {
          "alt": "用标签整理线索",
          "caption": "用标签整理线索"
        },
        {
          "alt": "把灵感整理进章节",
          "caption": "把灵感整理进章节"
        },
        {
          "alt": "看着灵感写正文",
          "caption": "看着灵感写正文"
        }
      ]
    }
  },
  "gallery": [
    {
      "src": "/images/storyflow/screenshot-01.png"
    },
    {
      "src": "/images/storyflow/screenshot-02.png"
    },
    {
      "src": "/images/storyflow/screenshot-03.png"
    },
    {
      "src": "/images/storyflow/screenshot-04.png"
    },
    {
      "src": "/images/storyflow/screenshot-05.png"
    }
  ]
},

  {
    slug: "desktop-time-companion",
    year: "2026",
    status: "release-preparation",
    technologies: ["Swift", "AppKit", "SwiftUI", "StoreKit 2"],
    platform: "macOS 13+",
    coverImage: { src: "/images/desktop-time-companion/app-icon.png", fit: "contain" },
    supportUrl: "https://b-plum.com/desktop-time-companion/support/",
    privacyPolicyUrl: "https://b-plum.com/desktop-time-companion/privacy/",
    featured: true,
    locales: {
      en: {
        title: "Desktop Time Companion",
        category: "Desktop App",
        summary: "A native macOS desktop companion that keeps clocks, stopwatches, and countdowns close at hand through a small cast of animated characters.",
        coverImage: { alt: "Desktop Time Companion app icon", caption: "Desktop Time Companion for macOS" },
        sections: [
          { id: "context", title: "Context & goal", content: "Desktop Time Companion began as an experiment in making everyday timekeeping feel present without becoming distracting. It lives directly on the macOS desktop and combines a clock, stopwatch, and countdown in one compact companion." },
          { id: "contribution", title: "My contribution", content: "I defined the product, interaction model, visual direction, native macOS architecture, multilingual interface, and StoreKit purchase flow. I also built the release checks that keep bundled themes, product identifiers, privacy claims, and App Store metadata aligned." },
          { id: "decisions", title: "Experience & decisions", content: "The character is the window: it can be moved and resized without adding a conventional frame or menu-bar item. Frequently used controls stay close to the character, while size, language, sound, motion, and theme settings remain in focused panels. Two themes are free and two are independently unlockable." },
          { id: "implementation", title: "Implementation", content: "AppKit owns the transparent desktop widget and window behavior, while SwiftUI presents settings and the theme store. A Foundation-only domain layer calculates deterministic time state. StoreKit 2 verified entitlements are the only purchase authority; local preferences never act as proof of purchase." },
          { id: "outcome", title: "Outcome & learnings", content: "The macOS app now covers clock, stopwatch, countdown, theme selection, purchase restoration, and English, Japanese, and Simplified Chinese interfaces. It is currently in Mac App Store release preparation, including sandbox purchase testing, signing, screenshots, and final review checks." },
        ],
      },
      ja: {
        title: "Desktop Time Companion",
        category: "デスクトップアプリ",
        summary: "時計、ストップウォッチ、カウントダウンを、小さなキャラクターとともにデスクトップへ置いておけるネイティブmacOSアプリです。",
        coverImage: { alt: "Desktop Time Companionのアプリアイコン", caption: "macOS向けDesktop Time Companion" },
        sections: [
          { id: "context", title: "背景と目標", content: "日常の時間管理を、気が散る道具ではなく、そばにいる存在にできないかと考えたことから始まりました。macOSのデスクトップに直接置き、時計、ストップウォッチ、カウントダウンを一つの小さなキャラクターにまとめています。" },
          { id: "contribution", title: "担当したこと", content: "製品定義、操作モデル、ビジュアル、macOSネイティブ構成、多言語UI、StoreKitの購入フローまで一貫して設計・実装しました。テーマ、商品ID、プライバシー表示、App Store用メタデータの整合性を確認するリリースチェックも構築しています。" },
          { id: "decisions", title: "体験設計と判断", content: "キャラクター自体をウィンドウとし、通常の枠やメニューバー項目を増やさずに移動・サイズ変更できるようにしました。頻繁な操作はキャラクターの近くに置き、サイズ、言語、音、モーション、テーマは専用画面へ集約しています。" },
          { id: "implementation", title: "実装", content: "AppKitが透過デスクトップウィジェットとウィンドウ制御を担い、SwiftUIが設定とテーマストアを表示します。Foundationのみのドメイン層で時間状態を決定的に計算し、購入はStoreKit 2の検証済み権利だけを利用可否の根拠にしています。" },
          { id: "outcome", title: "成果と学び", content: "時計、ストップウォッチ、カウントダウン、テーマ選択、購入の復元、英語・日本語・簡体中国語のUIを備えたmacOSアプリになりました。現在はサンドボックス購入テスト、署名、スクリーンショット、最終審査確認を含むMac App Store公開準備中です。" },
        ],
      },
      zh: {
        title: "桌面时间伙伴",
        category: "桌面应用",
        summary: "一款原生 macOS 桌面时间伴侣，让时钟、正计时和倒计时通过一组小小的动态角色常驻手边。",
        coverImage: { alt: "桌面时间伙伴应用图标", caption: "桌面时间伙伴 macOS 应用" },
        sections: [
          { id: "context", title: "背景与目标", content: "桌面时间伙伴始于一个小实验：能不能让日常计时保持在场，却不成为干扰。它直接待在 macOS 桌面上，将时钟、正计时和倒计时收进一个小巧的角色伴侣中。" },
          { id: "contribution", title: "我的工作", content: "我完成了产品定义、交互模型、视觉方向、macOS 原生架构、多语言界面和 StoreKit 购买流程，并建立了发布检查，使内置主题、商品 ID、隐私声明与 App Store 元数据保持一致。" },
          { id: "decisions", title: "体验与设计判断", content: "角色本身就是窗口，无需传统边框或额外菜单栏图标也能移动和缩放。常用操作留在角色身边，尺寸、语言、声音、动态和主题等低频设置则收入专门页面。应用包含两个免费主题和两个可独立解锁的主题。" },
          { id: "implementation", title: "实现方式", content: "AppKit 负责透明桌面挂件和窗口行为，SwiftUI 负责设置与主题商店。仅依赖 Foundation 的领域层以可确定方式计算时间状态。付费权益只以 StoreKit 2 验证结果为准，本地偏好不会被当作购买证明。" },
          { id: "outcome", title: "成果与收获", content: "目前已完成时钟、正计时、倒计时、主题选择、恢复购买，以及英语、日语和简体中文界面。项目正在进行 Mac App Store 上架准备，包括沙盒购买验证、签名、截图和最终发布检查。" },
        ],
      },
    },
  },
  {
    slug: "fusheng-records",
    year: "2026",
    status: "published",
    technologies: ["Agent Skills", "TypeScript", "Three.js", "IndexedDB"],
    platform: "ChatGPT / Codex",
    coverImage: { src: "https://raw.githubusercontent.com/Tabascoiiii/B-PLUM-FushengRecords/main/docs/images/album-cover.png" },
    gallery: [
      { src: "https://raw.githubusercontent.com/Tabascoiiii/B-PLUM-FushengRecords/main/docs/images/album-past.png" },
      { src: "https://raw.githubusercontent.com/Tabascoiiii/B-PLUM-FushengRecords/main/docs/images/album-future.png" },
    ],
    repositoryUrl: "https://github.com/Tabascoiiii/B-PLUM-FushengRecords",
    featured: true,
    locales: {
      en: {
        title: "B-PLUM-FushengRecords",
        category: "Agent Skill Plugin",
        summary: "A ChatGPT and Codex plugin that turns memories and future wishes into collectible tickets, then stores them in a local interactive album modeled after traditional Chinese books.",
        coverImage: { alt: "Closed Fusheng Records album on a traditional wooden desk", caption: "Closed Fusheng Records album" },
        gallery: [
          { alt: "Fusheng Records past chapter filled with memorial tickets", caption: "Past chapter with memorial tickets" },
          { alt: "Fusheng Records future chapter filled with wish tickets", caption: "Future chapter with wish tickets" },
        ],
        sections: [
          { id: "context", title: "Context & goal", content: "I made B-PLUM-FushengRecords to give memories and future wishes a form beyond a note or a folder of photos. Each moment becomes a ticket, and the tickets live in a local interactive album modeled after a traditional Chinese book." },
          { id: "contribution", title: "My contribution", content: "I handled the product concept, Skill architecture, ticket design, JSON contract, and album implementation. Separate Skills create tickets, build albums, collect PNG/JSON pairs, and prepare fictional samples." },
          { id: "decisions", title: "Experience & decisions", content: "The plugin shows a ticket brief before rendering anything. It creates the final PNG and JSON only after the user enters `出票` exactly, and it never overwrites an existing album directory. Fictional samples are labeled, while future tickets record a wish rather than promise an outcome." },
          { id: "implementation", title: "Implementation", content: "`make-life-ticket` writes matching PNG/JSON files. `bind-life-album` builds the album, `collect-life-tickets` imports complete pairs without redrawing or cropping the art, and `create-fusheng-record` coordinates the workflow. The album runs on TypeScript and Three.js; tickets added in the browser are stored in IndexedDB." },
          { id: "outcome", title: "Outcome & learnings", content: "The plugin can produce one ticket from a personal story or open with an album containing five fictional past tickets and five future tickets. I learned that when a tool handles personal material, confirmation and storage rules have to be part of the core workflow." },
        ],
      },
      ja: {
        title: "B-PLUM-FushengRecords",
        category: "エージェントスキルプラグイン",
        summary: "人生の記憶やこれから叶えたいことを切符に仕立て、古籍風のインタラクティブな冊子へ収める、ChatGPT・Codex向けプラグインです。データはローカルに保存します。",
        coverImage: { alt: "伝統的な机に置かれた、表紙を閉じた浮生録", caption: "表紙を閉じた浮生録" },
        gallery: [
          { alt: "思い出の記念票を収めた浮生録の過去篇", caption: "記念票を収めた過去篇" },
          { alt: "これから叶えたいことを記した切符を収めた浮生録の未来篇", caption: "願いの切符を収めた未来篇" },
        ],
        sections: [
          { id: "context", title: "背景と目標", content: "思い出やこれから叶えたいことを、メモや写真フォルダとは違う形で残すために制作しました。ひとつの場面を一枚の切符に仕立て、古籍をもとにしたインタラクティブな冊子へ収めます。" },
          { id: "contribution", title: "担当したこと", content: "企画、Skillの設計、票面デザイン、JSONのデータ仕様、冊子の実装を担当しました。切符の作成、冊子の構築、PNG/JSONの収録、虚構サンプルの準備は、それぞれ独立したSkillに分けています。" },
          { id: "decisions", title: "体験設計と判断", content: "完成した切符をすぐに生成せず、先に切符の設計案である票単を提示します。利用者が`出票`と正確に入力した場合だけPNGとJSONを作成し、既存ディレクトリは上書きしません。虚構サンプルは明記し、未来票は実現を約束するものではなく、願いの記録として扱います。" },
          { id: "implementation", title: "実装", content: "`make-life-ticket`は同名のPNG/JSONを生成し、`bind-life-album`は冊子を構築します。`collect-life-tickets`は元画像を描き直したり切り抜いたりせずにファイル一式を収録し、`create-fusheng-record`が全体を進行します。冊子はTypeScriptとThree.jsで実装し、ブラウザから追加した切符はIndexedDBに保存します。" },
          { id: "outcome", title: "成果と学び", content: "個人の物語から一枚の切符を作る機能と、過去5枚・未来5枚の虚構サンプルを収めた冊子を実装しました。個人的な内容を扱う機能では、生成結果だけでなく、確認方法と保存先まで設計する必要があると分かりました。" },
        ],
      },
      zh: {
        title: "B-PLUM-FushengRecords",
        category: "智能体技能插件",
        summary: "一款面向 ChatGPT 与 Codex 的本地优先插件，将人生故事和想抵达的未来做成可收藏的票根，再收进古籍式互动藏本。",
        coverImage: { alt: "放在传统书案上的合拢状态浮生录", caption: "合拢状态的浮生录" },
        gallery: [
          { alt: "收录往昔纪念票的浮生录过去篇", caption: "收录纪念票的过去篇" },
          { alt: "收录未来愿望票根的浮生录未来篇", caption: "收录愿望票根的未来篇" },
        ],
        sections: [
          { id: "context", title: "背景与目标", content: "B-PLUM-FushengRecords 始于一个问题：如何把已经发生的一幕或想抵达的未来，整理成比备忘录和照片文件夹更适合收藏的形式。项目选择用人生票根承载单个场景，再把票根收进一本默认在本地运行、带有传统古籍气质的互动藏本。" },
          { id: "contribution", title: "我的工作", content: "我独立完成了产品概念、Skill 工作流、确认规则、票面视觉、JSON 数据协议与互动藏本，并持续核对智能体实际生成的文件。出票、造册、同名 PNG/JSON 收录和虚构样票准备被拆分为职责明确的 Skills，再组合成面向 ChatGPT 与 Codex 的完整插件。" },
          { id: "decisions", title: "体验与设计判断", content: "流程不会直接生成完成票，而是先展示票单，只有使用者准确回复`出票`后才创建最终的 PNG 与 JSON。藏本默认保存在本地，不覆盖已有目录；虚构样票会明确标注，未来票也只记录愿望，不把它写成承诺。" },
          { id: "implementation", title: "实现方式", content: "`make-life-ticket` 生成同名 PNG/JSON，`bind-life-album` 建立藏本，`collect-life-tickets` 则在不重绘、不裁切原图的前提下收录完整文件对。`create-fusheng-record` 负责协调全流程；藏本使用 TypeScript 与 Three.js 构建，网页后来加入的票根保存在 IndexedDB 中。" },
          { id: "outcome", title: "成果与收获", content: "最终插件既能从一段个人故事生成单张票根，也能用过去5张、未来5张虚构样票建立完整藏本，再逐步替换为使用者自己的内容。这个项目让我确认，将明确确认、原文件保留和本地存储写进工作流，可以在保护私人内容的同时维持创作节奏。" },
        ],
      },
    },
  },
  {
    slug: "easy-cat-minesweeper",
    year: "2025",
    status: "published",
    technologies: ["Java", "Swing", "Game"],
    platform: "Desktop / JDK 17+",
    coverImage: { src: "https://raw.githubusercontent.com/AKIIIIIIIIIII/B-PLUM-EasyCatMinesweeper/main/docs/screenshot.jpg" },
    repositoryUrl: "https://github.com/AKIIIIIIIIIII/B-PLUM-EasyCatMinesweeper",
    featured: true,
    locales: {
      en: {
        title: "B-PLUM-EasyCatMinesweeper",
        category: "Mini Game",
        summary: "A desktop Minesweeper game built with Java Swing, with cat artwork and understated interaction feedback.",
        coverImage: { alt: "Cat-themed B-PLUM-EasyCatMinesweeper game board", caption: "Desktop game board" },
        sections: [
          { id: "context", title: "Context & goal", content: "B-PLUM-EasyCatMinesweeper rebuilds the standard Minesweeper rules as a Java Swing desktop game. Cat artwork and restrained feedback soften the familiar system-interface look without changing how the game works." },
          { id: "contribution", title: "My contribution", content: "I designed the visual direction, controls, game rules, and Java Swing implementation. The code separates window management, board layers, mine placement, number calculation, shared state, and UI settings." },
          { id: "decisions", title: "Experience & decisions", content: "The first click is always safe, so a round cannot end before the player has a chance to think. Left-click opens a tile; right-click adds or removes a marker. Hover and pressed states confirm input, while a small status area shows the remaining markers, elapsed time, and game state." },
          { id: "implementation", title: "Implementation", content: "`Minesweeper_Win` creates the Swing window and handles mouse input. `MapTop` and `MapBottom` keep the visible tiles separate from the minefield underneath; `BottomCat` places mines and `Num` calculates adjacent counts. `GameUtil` holds shared state, images, constants, and UI settings." },
          { id: "outcome", title: "Outcome & learnings", content: "The JDK 17+ game covers board generation, tile opening and marking, timing, status feedback, and win or loss handling. Separating the board state from its visible layer made the interaction rules easier to follow in code. The smaller lesson was visual: a few well-timed responses can change the feel of a game everyone already knows." },
        ],
      },
      ja: {
        title: "B-PLUM-EasyCatMinesweeper",
        category: "ミニゲーム",
        summary: "猫のビジュアルを取り入れた、Java Swing製のデスクトップ版マインスイーパーです。",
        coverImage: { alt: "猫のビジュアルを取り入れたB-PLUM-EasyCatMinesweeperのゲーム画面", caption: "デスクトップ版のプレイ画面" },
        sections: [
          { id: "context", title: "背景と目標", content: "マインスイーパーの基本ルールを保ったまま、Java Swingでデスクトップゲームとして作り直しました。猫のビジュアルと控えめな操作フィードバックを加え、従来のシステム画面より親しみやすい見た目にしています。" },
          { id: "contribution", title: "担当したこと", content: "企画、ビジュアル、操作、ゲームルール、Java Swingでの実装を担当しました。コードはウィンドウ、盤面レイヤー、地雷生成、数字計算、共有状態、UI設定の役割に分けています。" },
          { id: "decisions", title: "体験設計と判断", content: "開始直後の偶発的なゲームオーバーを防ぐため、最初にクリックしたマスには地雷を置きません。左クリックでマスを開き、右クリックで印を付け外しできます。ホバー中と押下中は表示を変え、操作が反映されたことを伝えます。残りの印、経過時間、ゲームの状態は小さなステータス欄にまとめました。" },
          { id: "implementation", title: "実装", content: "`Minesweeper_Win`はSwingウィンドウを生成し、マウス操作を処理します。`MapTop`と`MapBottom`は表側のマスと内部の地雷原を分け、`BottomCat`は地雷の生成、`Num`は周囲の地雷数の計算を担当します。共有状態、画像、定数、UI設定は`GameUtil`にまとめました。" },
          { id: "outcome", title: "成果と学び", content: "JDK 17以上で遊べるデスクトップゲームとして、安全な盤面生成、マスを開く操作と印付け、計時、状態表示、勝敗判定を実装しました。盤面の状態と表示を別レイヤーに分けたことで、操作ルールを追いやすい構成になりました。小さな反応を積み重ねるだけでも、定番ゲームの印象は変えられると分かりました。" },
        ],
      },
      zh: {
        title: "B-PLUM-EasyCatMinesweeper",
        category: "迷你游戏",
        summary: "一款使用 Java Swing 制作的桌面游戏，在熟悉的扫雷节奏中加入轻巧的猫咪主题视觉体验。",
        coverImage: { alt: "带有猫咪主题视觉的 B-PLUM-EasyCatMinesweeper 游戏界面", caption: "可实际游玩的桌面界面" },
        sections: [
          { id: "context", title: "背景与目标", content: "B-PLUM-EasyCatMinesweeper 起源于一次独立的桌面开发实验：用 Java Swing 重做熟悉的扫雷循环，并借助猫咪主题图像和柔和的视觉反馈，让体验更容易亲近。目标是做出一款小巧而完整的游戏，在保留玩家熟悉规则的同时，摆脱传统系统界面的生硬感。" },
          { id: "contribution", title: "我的工作", content: "我独立完成了产品概念、视觉方向、交互行为、游戏规则与 Java Swing 实现，并按照窗口、棋盘图层、地雷生成、数字计算、共享状态和界面设置等职责组织代码。" },
          { id: "decisions", title: "体验与设计判断", content: "第一次点击始终安全，让新一局不会因偶然而立刻结束。左键翻开方格，右键添加或移除标记，悬停和按下状态会清楚回应每次操作。紧凑的状态区持续显示剩余标记、经过时间和当前游戏状态，同时不打断游玩。" },
          { id: "implementation", title: "实现方式", content: "`Minesweeper_Win` 创建 Swing 窗口并处理鼠标事件，`MapTop` 与 `MapBottom` 将可见方格层和底层雷区分离。`BottomCat` 负责生成地雷，`Num` 计算周围地雷数量，`GameUtil` 则集中管理共享状态、图片、常量与界面设置。" },
          { id: "outcome", title: "成果与收获", content: "最终完成了一个可在 JDK 17 及以上环境运行的桌面游戏闭环，包括安全棋盘生成、翻开与标记操作、计时、状态反馈及胜负处理。开发过程进一步证明，将棋盘状态与可见图层分离能让交互规则更易梳理，而细微反馈也能为熟悉的游戏赋予独特个性。" },
        ],
      },
    },
  },
  {
    slug: "plum-b",
    year: "2025",
    status: "published",
    technologies: ["Swift", "SwiftUI", "I Ching"],
    platform: "iOS / SwiftUI",
    coverImage: { src: "https://raw.githubusercontent.com/AKIIIIIIIIIII/B-PLUM-Ask/main/docs/images/result-page.png" },
    gallery: [
      { src: "https://raw.githubusercontent.com/AKIIIIIIIIIII/B-PLUM-Ask/main/docs/images/input-empty.png" },
      { src: "https://raw.githubusercontent.com/AKIIIIIIIIIII/B-PLUM-Ask/main/docs/images/input-ready.png" },
    ],
    repositoryUrl: "https://github.com/AKIIIIIIIIIII/B-PLUM-Ask",
    featured: true,
    locales: {
      en: {
        title: "B-PLUM-Ask",
        category: "Mobile App",
        summary: "A SwiftUI app that casts an I Ching hexagram from three numbers and presents the reading in a calm, legible layout.",
        coverImage: { alt: "B-PLUM-Ask hexagram reading screen", caption: "Generated hexagram reading" },
        gallery: [
          { alt: "B-PLUM-Ask before any numbers are entered", caption: "Empty input screen" },
          { alt: "B-PLUM-Ask with all three numbers entered", caption: "Completed input screen" },
        ],
        sections: [
          { id: "context", title: "Context & goal", content: "B-PLUM-Ask turns a three-number I Ching consultation into a mobile reading flow. The interface keeps the source material's structure and typographic character, but separates the short input task from the longer reading." },
          { id: "contribution", title: "My contribution", content: "I designed the product, visual system, interaction flow, typography, and SwiftUI implementation. That included the path from three numeric inputs to a result and the order in which each part of the reading appears." },
          { id: "decisions", title: "Experience & decisions", content: "The input screen contains only the three number fields and the controls needed to cast. Once the numbers are ready, the app opens a longer result view. Spacing and heading scale distinguish the judgment, commentary, moving line, and full reading without splitting them into a stack of cards." },
          { id: "implementation", title: "Implementation", content: "SwiftUI drives both the input and result screens. The three numbers generate a hexagram, then the result view presents the gua, judgment text, da xiang, tuan zhuan, moving line, and all six lines in reading order." },
          { id: "outcome", title: "Outcome & learnings", content: "The prototype starts with an empty form and ends with a readable hexagram result. I found that dense classical text did not need to be shortened for a phone screen; clearer hierarchy and more deliberate spacing were enough to make each layer easier to follow." },
        ],
      },
      ja: {
        title: "B-PLUM-Ask",
        category: "モバイルアプリ",
        summary: "3つの数字から易の卦を立て、結果を落ち着いて読める形で表示するSwiftUIアプリです。",
        coverImage: { alt: "B-PLUM-Askの占断結果画面", caption: "生成した占断結果" },
        gallery: [
          { alt: "数字を入力する前のB-PLUM-Askの画面", caption: "入力前の画面" },
          { alt: "3つの数字を入力したB-PLUM-Askの画面", caption: "卦を立てる前の入力完了画面" },
        ],
        sections: [
          { id: "context", title: "背景と目標", content: "3つの数字で卦を立てる流れを、スマートフォンで迷わず操作できる形にまとめました。原典の構成と文字の雰囲気を残しながら、入力画面と長い結果画面の役割を分けています。" },
          { id: "contribution", title: "担当したこと", content: "企画、ビジュアル、操作フロー、タイポグラフィ、SwiftUIでの実装を担当しました。3つの数字を入力してから結果を読むまでの流れと、解説項目の表示順を設計しています。" },
          { id: "decisions", title: "体験設計と判断", content: "入力画面には3つの数値欄と必要な操作だけを置き、数字がそろった後に結果画面を表示します。卦辞、解説、変爻、全体の読みは、余白と見出しの差で整理し、別々のカードには分けません。" },
          { id: "implementation", title: "実装", content: "入力画面と結果画面はSwiftUIで実装しました。3つの数値から卦を生成し、結果画面に本卦、卦辞、大象、彖伝、変爻、六爻を順番に表示します。" },
          { id: "outcome", title: "成果と学び", content: "未入力の状態から占断結果の表示まで動作するプロトタイプを実装しました。情報量の多い古典テキストでも、内容を削るのではなく、階層と余白を整えることで読みやすくできると分かりました。" },
        ],
      },
      zh: {
        title: "B-PLUM-Ask",
        category: "移动应用",
        summary: "一款 SwiftUI 应用，将三个数字的易经占问转化为安静、清晰的结果阅读体验。",
        coverImage: { alt: "B-PLUM-Ask 卦象结果页面", caption: "生成的卦象结果" },
        gallery: [
          { alt: "B-PLUM-Ask 空白输入页面", caption: "尚未输入的状态" },
          { alt: "B-PLUM-Ask 可以起卦的输入页面", caption: "准备起卦的状态" },
        ],
        sections: [
          { id: "context", title: "背景与目标", content: "B-PLUM-Ask 始于一个问题：如何把通过三个数字进行的易经占问，变成安静的移动端阅读体验，而不是信息密集的工具界面。项目希望尊重原始内容的象征结构与文字氛围，同时让用户在现代手机上从输入清晰地走向解读。" },
          { id: "contribution", title: "我的工作", content: "我独立完成了产品概念、视觉方向、交互流程、字体体系与 SwiftUI 实现，并定义了用户如何从三个数字输入进入生成结果，以及各层解读内容在屏幕上的阅读顺序。" },
          { id: "decisions", title: "体验与设计判断", content: "起卦流程刻意保持输入状态的简洁，只有三个数字准备完成后，页面才展开为较长的结果内容。通过留白、克制的字号层级和稳定的标题节奏，卦辞、解说、动爻与完整解读彼此分明，却不会变成互不相干的卡片。" },
          { id: "implementation", title: "实现方式", content: "应用使用 SwiftUI 构建输入与结果流程。三个数字生成卦象后，结果页按照结构化的阅读顺序呈现本卦、卦辞、大象、彖传、动爻与全部六爻内容。" },
          { id: "outcome", title: "成果与收获", content: "最终原型完成了从空白输入到生成可读卦象结果的完整旅程。这个项目让我确认，密集的古典内容并不需要为了效率而被压缩；谨慎的层级、间距与阅读节奏，既能保留上下文，也能让每一层内容更容易吸收。" },
        ],
      },
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectLocale(project: Project, locale: Locale) {
  return project.locales[locale] ?? project.locales.zh;
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
