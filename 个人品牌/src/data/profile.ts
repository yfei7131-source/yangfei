export type ActionVariant = "primary" | "secondary" | "ghost";

export type Profile = {
  site: {
    title: string;
    description: string;
    keywords: string[];
    nav: {
      label: string;
      href: string;
    }[];
  };
  person: {
    name: string;
    position: string;
    intro: string;
    location: string;
    avatar: {
      src: string;
      alt: string;
    };
  };
  hero: {
    id: string;
    eyebrow: string;
    tags: string[];
    actions: {
      label: string;
      href: string;
      variant: ActionVariant;
      download?: boolean;
    }[];
    dataLabels: {
      label: string;
      value: string;
    }[];
    metrics: {
      label: string;
      value: string;
    }[];
  };
  sections: {
    about: {
      id: string;
      eyebrow: string;
      title: string;
      paragraphs: string[];
      highlights: {
        label: string;
        value: string;
      }[];
      focusTitle: string;
      focus: string[];
    };
    skills: {
      id: string;
      eyebrow: string;
      title: string;
      description: string;
      groups: {
        title: string;
        description: string;
        items: {
          name: string;
          level: number;
        }[];
      }[];
    };
    experience: {
      id: string;
      eyebrow: string;
      title: string;
      description: string;
      labels: {
        responsibilities: string;
        achievements: string;
      };
      items: {
        company: string;
        role: string;
        period: string;
        location: string;
        summary: string;
        responsibilities: string[];
        achievements: string[];
        keywords: string[];
      }[];
    };
    projects: {
      id: string;
      eyebrow: string;
      title: string;
      description: string;
      labels: {
        content: string;
        results: string;
        tech: string;
      };
      items: {
        name: string;
        role: string;
        period: string;
        summary: string;
        content: string[];
        results: string[];
        tech: string[];
        image?: string;
        imageAlt?: string;
        imageFit?: "cover" | "contain";
      }[];
    };
    resume: {
      id: string;
      eyebrow: string;
      title: string;
      summary: string;
      download: {
        label: string;
        href: string;
      };
      openPdf: {
        label: string;
      };
      pages: string[];
    };
    contact: {
      id: string;
      eyebrow: string;
      title: string;
      description: string;
      links: {
        label: string;
        value: string;
        href: string;
      }[];
    };
  };
  footer: {
    text: string;
  };
};

export const profile: Profile = {
  site: {
    title: "杨飞｜智能制造复合型工程师",
    description: "横跨 SMT 现场工艺设备、售后服务工程师、软件全栈、质量体系和工业 AI Agent 方向的个人品牌网站。",
    keywords: ["杨飞", "智能制造", "SMT", "设备维护维修", "质量体系", "软件开发", "工业 AI Agent"],
    nav: [
      { label: "首页", href: "#home" },
      { label: "关于我", href: "#about" },
      { label: "技能", href: "#skills" },
      { label: "经历", href: "#experience" },
      { label: "项目", href: "#projects" },
      { label: "简历", href: "#resume" },
      { label: "联系", href: "#contact" }
    ]
  },
  person: {
    name: "杨飞",
    position: "智能制造复合型工程师 / SMT 工艺设备 / 软件全栈 / 质量体系 / 工业 AI Agent",
    intro: "横跨 SMT 现场工艺设备、售后服务工程师、全栈软件开发、工厂质量管理体系与工业软件/系统 AI Agent，具备 6 年工作经验。",
    location: "中国 · 深圳",
    avatar: {
      src: "/avatar.jpg",
      alt: "个人头像"
    }
  },
  hero: {
    id: "home",
    eyebrow: "AI Product Portfolio · Smart Manufacturing",
    tags: ["SMT 设备维护维修", "SMT 工艺", "质量体系", "软件开发", "工业 AI Agent", "售后服务工程师"],
    actions: [
      { label: "查看项目", href: "#projects", variant: "primary" },
      { label: "下载简历", href: "/resume.pdf", variant: "secondary", download: true },
      { label: "联系我", href: "#contact", variant: "ghost" }
    ],
    dataLabels: [
      { label: "现场问题闭环", value: "Process Loop" },
      { label: "知识库驱动", value: "RAG Ready" },
      { label: "工程数据可视化", value: "Live Dashboard" }
    ],
    metrics: [
      { label: "制造现场经验", value: "6 年" },
      { label: "改善项目沉淀", value: "30+" },
      { label: "跨域技能栈", value: "6 类" }
    ]
  },
  sections: {
    about: {
      id: "about",
      eyebrow: "About",
      title: "把制造现场经验，转化为可复制的数字化能力",
      paragraphs: [
        "我关注制造业一线真实问题：SMT 现场工艺设备、设备维护维修、质量体系运行、工业软件落地，以及工程经验如何被系统化复用。",
        "我的工作方式是把现场机理、设备经验、质量管理体系和软件开发结合起来，用轻量系统、数据看板和 AI Agent 帮助团队更快定位问题、复盘经验、推动改善。",
        "我希望把现场经验转化为真正可交付、可使用、可持续迭代的智能制造工具。"
      ],
      highlights: [
        { label: "核心方向", value: "工业 AI Agent" },
        { label: "业务场景", value: "SMT / 设备 / 质量体系" },
        { label: "交付形态", value: "全栈工具 / 系统 / Agent" }
      ],
      focusTitle: "当前关注",
      focus: ["制造业知识库结构化", "设备点检与异常分析", "制程参数追溯", "工程师 AI 助手", "低成本数字化工具"]
    },
    skills: {
      id: "skills",
      eyebrow: "Skill System",
      title: "技能体系",
      description: "围绕制造业工程现场、工艺品质、工业软件和 AI 工具链构建复合能力。",
      groups: [
        {
          title: "制造业现场能力",
          description: "理解产线节拍、现场协同、异常闭环和改善推进。",
          items: [
            { name: "产线异常分析", level: 92 },
            { name: "跨部门沟通", level: 88 },
            { name: "标准化作业", level: 86 },
            { name: "持续改善", level: 90 }
          ]
        },
        {
          title: "SMT 工艺能力",
          description: "覆盖印刷、贴片、回流、AOI 与良率问题定位。",
          items: [
            { name: "锡膏印刷参数", level: 88 },
            { name: "贴片偏移分析", level: 84 },
            { name: "回流曲线优化", level: 82 },
            { name: "不良机理分析", level: 90 }
          ]
        },
        {
          title: "设备能力",
          description: "关注设备点检、保养、报警复盘与稼动率提升。",
          items: [
            { name: "设备点检体系", level: 86 },
            { name: "故障树分析", level: 84 },
            { name: "OEE 改善", level: 80 },
            { name: "备件与保养策略", level: 78 }
          ]
        },
        {
          title: "品质工具能力",
          description: "用结构化方法推动问题分析、验证和长期管控。",
          items: [
            { name: "8D 报告", level: 88 },
            { name: "FMEA", level: 80 },
            { name: "SPC", level: 82 },
            { name: "鱼骨图 / 5Why", level: 90 }
          ]
        },
        {
          title: "软件开发能力",
          description: "从工程问题出发构建轻量、可维护、可迭代的工具。",
          items: [
            { name: "Next.js / React", level: 84 },
            { name: "TypeScript", level: 82 },
            { name: "Python 自动化", level: 86 },
            { name: "数据可视化", level: 84 }
          ]
        },
        {
          title: "AI 工具能力",
          description: "将工程经验、文档和数据组织成可调用的智能工作流。",
          items: [
            { name: "Prompt Engineering", level: 88 },
            { name: "RAG 知识库", level: 78 },
            { name: "Agent 工作流", level: 82 },
            { name: "工业场景建模", level: 86 }
          ]
        }
      ]
    },
    experience: {
      id: "experience",
      eyebrow: "Experience",
      title: "工作经历",
      description: "从一线制造问题出发，负责工艺改善、品质闭环和数字化工具落地。",
      labels: {
        responsibilities: "工作内容",
        achievements: "成果亮点"
      },
      items: [
        {
          company: "某智能制造企业",
          role: "高级工艺工程师",
          period: "2021 - 至今",
          location: "深圳",
          summary: "负责 SMT 制程优化、跨部门异常闭环、质量改善项目和工程数据沉淀。",
          responsibilities: [
            "建立关键制程参数追溯表，规范印刷、贴片、回流段的异常记录方式。",
            "组织工程、品质、生产、设备团队进行重点不良专项分析和复盘。",
            "将高频问题整理为知识库条目，推动经验从个人能力转为团队资产。"
          ],
          achievements: [
            "推动重点机种良率稳定提升，并形成可复用的问题分析模板。",
            "搭建轻量数据看板，缩短异常复盘和日报整理时间。",
            "沉淀现场问题案例库，为后续 AI Agent 试点提供结构化素材。"
          ],
          keywords: ["SMT", "良率改善", "数据看板", "知识沉淀"]
        },
        {
          company: "某电子制造工厂",
          role: "设备与品质工程师",
          period: "2017 - 2021",
          location: "东莞",
          summary: "参与设备维护、品质异常分析、工艺标准化和现场改善项目。",
          responsibilities: [
            "跟进设备报警、停机、点检和保养记录，分析重复性异常原因。",
            "配合品质团队完成客户投诉、制程异常和批量风险排查。",
            "推动现场作业文件、点检表和异常处理流程标准化。"
          ],
          achievements: [
            "降低重复设备异常对产线节拍的影响。",
            "提升异常响应透明度，让问题定位和责任协同更加清晰。",
            "参与多个制程改善项目，积累设备、工艺和品质交叉经验。"
          ],
          keywords: ["设备维护", "品质异常", "点检保养", "现场改善"]
        }
      ]
    },
    projects: {
      id: "projects",
      eyebrow: "Portfolio",
      title: "项目作品集",
      description: "项目聚焦 SMT 现场智能系统、整线规划架设、生产追踪与智能排程，体现从现场工程到全栈软件落地的复合能力。",
      labels: {
        content: "项目内容",
        results: "业绩亮点",
        tech: "技术关键词"
      },
      items: [
        {
          name: "芯序 SMT 智能系统",
          role: "全栈开发工程师",
          period: "2026.04-2026.06",
          summary: "基于多年行业技术积累与 SMT 现场实际情况开发的智能制造系统，覆盖 PC 网页端、平板端和在线看板。",
          content: [
            "搭建 PC 网页端、平板端、在线看板一体化应用。",
            "开放 Excel/CSV 数据上传接口，采集印刷参数、炉温参数、SPI 参数、缺陷与 AOI 缺陷用于分析。",
            "覆盖 ESOP、锡膏管控、数字孪生、工艺/案例库沉淀等现场场景。",
            "支持 SMT 异常排查链、炉温参数分析与预测、印刷参数推荐、问答小助手和 8D 报告生成。"
          ],
          results: [
            "独立完成需求、架构、前后端、测试部署与上线。",
            "帮助工程团队进行分析复盘、工艺优化和快速问题排查，减少产线停线时间与个人经验依赖。",
            "形成工艺/案例库沉淀，推动 ESOP 文件形成标准化规范化可视化。",
            "已试点一家中型制造企业，上线 8 条 SMT 生产线。"
          ],
          tech: ["Python", "Streamlit", "Pandas", "Plotly", "MySQL", "Excel/CSV", "AI Agent"],
          image: "/projects/xinxu-smt-workbench.png",
          imageAlt: "芯序 SMT 工作台系统截图",
          imageFit: "contain"
        },
        {
          name: "SMT 整线线体规划架设",
          role: "设备工程师",
          period: "2026.02.24-2026.03.01",
          summary: "参与车间 CAD 工程图纸和线体规划，完成 8 条 SMT 整线设备进场、水平校正、接电接气、ESD 接地流板测试及保养。",
          content: [
            "参与车间 CAD 工程图纸规划、线体规划和变迁/架设/复工复产安排。",
            "组织 5 名技术员，协调 AS401 水平仪、65 板手、撬棍、量具站、CPK 玻璃板、CPK 物料、润滑扳手等工具。",
            "规划并落地印刷机、SPI、贴片机、回流焊、AOI 等 8 条 SMT 整线。",
            "完成水平校正、接电接气、ESD 接地流板测试和设备保养。"
          ],
          results: [
            "变迁实际用时 7 天，设备完好率 95%。",
            "处理地脚变形损坏、NPM 头部控制板卡烧毁等异常，保障复产节奏。",
            "变迁工具采购与设备配件维修投入远低于供应商报价。",
            "比供应商提前 2 天，节约约 70000 RMB，后续工治具可用于 TPM。"
          ],
          tech: ["CAD 规划", "SMT 整线", "设备架设", "ESD", "TPM", "现场协调"]
        },
        {
          name: "SMT 生产追踪与智能排程管理系统",
          role: "全栈开发工程师",
          period: "2025.11-2026.01",
          summary: "个人全栈项目，面向 SMT 生产排程与工单追踪，替代 Excel 排程并提升排程透明度。",
          content: [
            "覆盖工单管理、线体排程、异常记录、交期预警、换线管理、锡膏钢网管理。",
            "包含甘特图、OEE/SPC 分析模块、自动排程和冲突检查。",
            "支持工单池、甘特图排程、自动排程和冲突检查，可直接调整工单顺序。",
            "用于替代 Excel 排程和人工反复确认进度。"
          ],
          results: [
            "独立开发 SMT 生产排程与工单追踪系统，可查看各产线工单顺序和生产负载。",
            "系统支持未排工单池、甘特图排程、自动排程和冲突检查。",
            "排程场景测算中，可将每日排程整理时间由 1-2 小时缩短至 10-30 分钟。"
          ],
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "SQLAlchemy", "SQLite/PostgreSQL", "Docker"],
          image: "/projects/smt-schedule-management.jpg",
          imageAlt: "SMT 生产追踪与智能排程管理系统截图",
          imageFit: "contain"
        }
      ]
    },
    resume: {
      id: "resume",
      eyebrow: "Resume",
      title: "PDF 简历原版",
      summary: "以下为 PDF 简历原版页面展示，支持下载与新窗口打开。",
      download: {
        label: "下载 PDF 简历",
        href: "/resume.pdf"
      },
      openPdf: {
        label: "新窗口打开 PDF"
      },
      pages: ["/resume-pages/page-1.png", "/resume-pages/page-2.png", "/resume-pages/page-3.png", "/resume-pages/page-4.png"]
    },
    contact: {
      id: "contact",
      eyebrow: "Contact",
      title: "联系方式",
      description: "欢迎交流制造业数字化、工业软件、SMT 改善和 AI Agent 落地实践。",
      links: [
        { label: "邮箱", value: "yfei7131@gmail.com", href: "mailto:yfei7131@gmail.com" },
        { label: "微信", value: "YY204FF", href: "#" },
        { label: "手机", value: "17754719668", href: "tel:17754719668" }
      ]
    }
  },
  footer: {
    text: "杨飞 · 智能制造复合型工程师"
  }
};
