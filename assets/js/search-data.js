// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-",
    title: "",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-home",
          title: "Home",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/index.html";
          },
        },{id: "nav-articles",
          title: "Articles",
          description: "Everything I have written on engineering, AI, automation and leadership, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/articles/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Platforms, products, open-source tools and AI experiments I have built and led.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repos",
          title: "Repos",
          description: "Open-source work, experiments and tools from over a decade of building software.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-about",
          title: "About",
          description: "Kent Aguilar is a technology executive and engineering leader focused on enterprise platforms, workflow automation, applied AI and high-trust teams.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/about/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "Work inquiries, partnerships, speaking and advisory. Send Kent Aguilar a message.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "post-llms-and-python-from-first-api-call-to-something-useful",
        
          title: "LLMs and Python: From First API Call to Something Useful",
        
        description: "A practical guide to building with large language models in Python, covering your first call, structured outputs, streaming, tools, error handling and testing.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/llms-and-python/";
          
        },
      },{id: "post-what-are-mcp-servers-and-how-do-they-actually-work",
        
          title: "What Are MCP Servers, and How Do They Actually Work?",
        
        description: "A plain-English guide to the Model Context Protocol, from the USB-C analogy to the JSON-RPC messages underneath, with a small server you can build in an afternoon.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcp-servers-explained/";
          
        },
      },{id: "post-ai-agents-in-practice-what-they-are-how-they-work-and-where-they-break",
        
          title: "AI Agents in Practice - What They Are, How They Work, and Where...",
        
        description: "A practical, slightly opinionated look at AI agents, from the basic loop and tool calling to memory, multi-agent setups, evaluation and the guardrails that keep them out of trouble.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai-agents-in-practice/";
          
        },
      },{id: "post-docker-in-15-minutes",
        
          title: "Docker in 15 Minutes",
        
        description: "A fast, practical tour of Docker, from your first container to a multi-service app with Docker Compose.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/docker-in-15-minutes/";
          
        },
      },{id: "post-the-systems-thinker-why-the-best-leaders-stop-fixing-problems",
        
          title: "The Systems Thinker: Why the Best Leaders Stop Fixing Problems",
        
        description: "Most problems leaders face are not events to be fixed but patterns produced by the system around them. Notes on learning to see, and lead, the whole.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/the-systems-thinker/";
          
        },
      },{id: "post-corporate-leadership-strategy-in-the-age-of-ai",
        
          title: "Corporate Leadership Strategy in the Age of AI",
        
        description: "AI is no longer an IT project. Here is how executives can set strategy, govern risk, and lead people through an AI transformation that actually creates value.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/corporate-leadership-strategy-and-ai/";
          
        },
      },{id: "post-doing-agile-scrum-when-you-are-an-experienced-project-manager",
        
          title: "Doing Agile Scrum When You Are an Experienced Project Manager",
        
        description: "Your project management experience is an asset in Scrum, as long as you know which habits to keep and which to unlearn.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/agile-scrum-for-experienced-project-managers/";
          
        },
      },{id: "post-typescript-in-15-minutes",
        
          title: "TypeScript in 15 Minutes",
        
        description: "A fast, practical tour of TypeScript for developers who already know some JavaScript.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/typescript-in-15-minutes/";
          
        },
      },{id: "post-python-in-2-minutes",
        
          title: "Python in 2 Minutes",
        
        description: "The essentials of Python on a single page. Set a timer and read fast.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/python-in-2-minutes/";
          
        },
      },{id: "post-ai-ended-coding-jobs",
        
          title: "AI Ended Coding Jobs?",
        
        description: "AI can write code now. That does not mean the end of software engineers. It means the job is changing, fast.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai-ended-coding-jobs/";
          
        },
      },{id: "post-claude-and-the-ai-augmented-team-lessons-from-putting-ai-to-work",
        
          title: "Claude and the AI-Augmented Team - Lessons from Putting AI to Work",
        
        description: "What changes when AI assistants like Claude become part of how engineering and business teams actually work, and how to adopt them responsibly.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/claude-and-ai/";
          
        },
      },{id: "post-automating-the-busywork-a-leader-39-s-playbook-for-make-and-workflow-automation",
        
          title: "Automating the Busywork - A Leader&#39;s Playbook for Make and Workflow Automation",
        
        description: "How visual automation platforms like Make turn repetitive work into reliable systems, and how to roll them out without creating chaos.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/make-workflow-automation/";
          
        },
      },{id: "post-leading-with-purpose-creating-hope-through-service-and-leadership",
        
          title: "Leading with Purpose: Creating Hope Through Service and Leadership",
        
        description: "Empowering communities through compassion, action, and meaningful change.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/leading-with-purpose/";
          
        },
      },{id: "post-building-a-product-that-matters",
        
          title: "Building a Product That Matters",
        
        description: "How purpose, empathy, and execution drive meaningful innovation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/building-a-product-that-matters/";
          
        },
      },{id: "post-the-critical-role-of-a-club-management-system-in-modern-organizations",
        
          title: "The Critical Role of a Club Management System in Modern Organizations",
        
        description: "Why clubs and associations are centralizing operations, engagement and finances in one digital platform.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/club-management-system/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-campaign-studio",
          title: 'Campaign Studio',
          description: "A marketing content pipeline run with Claude Code that turns one product brief into on-brand campaign assets, with every piece reviewed before it ships.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_campaign-studio/";
            },},{id: "projects-intake-autopilot",
          title: 'Intake Autopilot',
          description: "A Make + AI workflow that classifies, summarizes and routes incoming requests, with a human approving every reply.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_intake-autopilot/";
            },},{id: "projects-rapidorm",
          title: 'RapidORM',
          description: "Dynamic object-relational mapping for .NET that lets you run CRUD operations on the fly across SQL Server, MySQL and SQLite.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_rapidorm/";
            },},{id: "projects-chatexpress",
          title: 'ChatExpress',
          description: "A lightweight real-time chat app with a public room and private one-to-one conversations.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_chatexpress/";
            },},{id: "projects-clinic-management-system",
          title: 'Clinic Management System',
          description: "A digital front desk and back office for clinics, covering patients, appointments, consultations and billing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_clinic-management-system/";
            },},{id: "projects-club-management-system",
          title: 'Club Management System',
          description: "A platform for clubs and associations to manage members, dues, events and communication in one place.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_club-management-system/";
            },},{id: "projects-point-of-sale-system",
          title: 'Point of Sale System',
          description: "A fast checkout and inventory platform for retail, with sales, stock and reports in real time.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_point-of-sale-system/";
            },},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/kentaguilar", "_blank");
        },
      },{
        id: 'social-medium',
        title: 'Medium',
        section: 'Socials',
        handler: () => {
          window.open("https://medium.com/@kentaguilar", "_blank");
        },
      },{
        id: 'social-stackoverflow',
        title: 'Stackoverflow',
        section: 'Socials',
        handler: () => {
          window.open("https://stackoverflow.com/users/2814021/kent-aguilar", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
