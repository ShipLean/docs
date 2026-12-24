import type { StarlightUserConfig } from '@astrojs/starlight/types';

export const sidebar = [
  {
    "label": "Home",
    "items": [
      {
        "label": "ShipLean documentation",
        "link": "/"
      }
    ]
  },
  {
    "label": "Get started",
    "items": [
      {
        "label": "What is ShipLean",
        "link": "/start/overview/"
      },
      {
        "label": "Quick start: Docker Compose",
        "link": "/start/quickstart/"
      },
      {
        "label": "Install for production",
        "link": "/start/production/"
      },
      {
        "label": "Scheduled backups and restore",
        "link": "/start/guides/backups/"
      },
      {
        "label": "Configuration reference",
        "link": "/start/configuration/"
      },
      {
        "label": "Storage options",
        "link": "/start/storage/"
      },
      {
        "label": "Sign-in options",
        "link": "/start/sign-in/"
      },
      {
        "label": "Running more than one instance",
        "link": "/start/scaling/"
      },
      {
        "label": "Integrations",
        "link": "/start/integrations/"
      },
      {
        "label": "Usage analytics",
        "link": "/start/analytics/"
      },
      {
        "label": "Your first project in 10 minutes",
        "link": "/start/guides/first-project/"
      },
      {
        "label": "Import from Jira",
        "link": "/start/guides/jira-import/"
      },
      {
        "label": "Run a Scrum sprint",
        "link": "/start/guides/scrum-sprint/"
      },
      {
        "label": "Run Kanban",
        "link": "/start/guides/kanban/"
      },
      {
        "label": "Connect Claude Code and capture your first idea",
        "link": "/start/guides/first-agent/"
      }
    ]
  },
  {
    "label": "Using the app",
    "items": [
      {
        "label": "Navigating ShipLean",
        "link": "/ui/navigation/"
      },
      {
        "label": "ShipLean on your phone",
        "link": "/ui/mobile/"
      },
      {
        "label": "ShipLean in a phone browser",
        "link": "/ui/mobile-web/"
      },
      {
        "label": "Sign in and your profile",
        "link": "/ui/profile/"
      },
      {
        "label": "Backlogs",
        "link": "/ui/backlogs/"
      },
      {
        "label": "Work items",
        "link": "/ui/work-items/"
      },
      {
        "label": "Task changes",
        "link": "/ui/task-changes/"
      },
      {
        "label": "Features and the Feature editor",
        "link": "/ui/features/"
      },
      {
        "label": "Design",
        "link": "/ui/design/"
      },
      {
        "label": "Design review",
        "link": "/ui/design-review/"
      },
      {
        "label": "Boards",
        "link": "/ui/boards/"
      },
      {
        "label": "Board settings",
        "link": "/ui/board-settings/"
      },
      {
        "label": "Sprints",
        "link": "/ui/sprints/"
      },
      {
        "label": "Sprint planning and capacity",
        "link": "/ui/planning/"
      },
      {
        "label": "Sprint backlog",
        "link": "/ui/sprint-backlog/"
      },
      {
        "label": "Sprint retro",
        "link": "/ui/sprint-retro/"
      },
      {
        "label": "Sprint demos",
        "link": "/start/guides/sprint-demos/"
      },
      {
        "label": "Taskboard",
        "link": "/ui/taskboard/"
      },
      {
        "label": "Feature board",
        "link": "/ui/feature-board/"
      },
      {
        "label": "Feature timeline",
        "link": "/ui/feature-timeline/"
      },
      {
        "label": "Rituals",
        "link": "/ui/rituals/"
      },
      {
        "label": "Inspection: lead time, quality and cost",
        "link": "/ui/inspection/"
      },
      {
        "label": "How Inspection measures",
        "link": "/ui/inspection-measures/"
      },
      {
        "label": "Retrospectives",
        "link": "/ui/retrospectives/"
      },
      {
        "label": "Meetings",
        "link": "/ui/meetings/"
      },
      {
        "label": "Ways of working",
        "link": "/ui/ways-of-working/"
      },
      {
        "label": "Project settings",
        "link": "/ui/project-settings/"
      },
      {
        "label": "New project",
        "link": "/ui/new-project/"
      },
      {
        "label": "Jira import",
        "link": "/ui/import/"
      },
      {
        "label": "Instance settings",
        "link": "/ui/instance/"
      },
      {
        "label": "Connecting an agent: the consent screen",
        "link": "/ui/authorize/"
      }
    ]
  },
  {
    "label": "Agents and MCP",
    "items": [
      {
        "label": "Agents in ShipLean",
        "link": "/agents/overview/"
      },
      {
        "label": "Connect an agent",
        "link": "/agents/connect/"
      },
      {
        "label": "Authentication options",
        "link": "/agents/auth/"
      },
      {
        "label": "Scopes and step-up",
        "link": "/agents/scopes/"
      },
      {
        "label": "Tool reference",
        "link": "/agents/tools/"
      },
      {
        "label": "Example prompts",
        "link": "/agents/prompts/"
      },
      {
        "label": "Cloud agent integration",
        "link": "/agents/cloud-agent-integration/"
      },
      {
        "label": "Cursor cloud agents",
        "link": "/agents/cursor-cloud/"
      },
      {
        "label": "Why an agent session ended",
        "link": "/agents/session-troubleshooting/"
      }
    ]
  },
  {
    "label": "Working with ShipLean",
    "items": [
      {
        "label": "The flow at a glance",
        "link": "/work/flow/"
      },
      {
        "label": "Epics as areas",
        "link": "/work/epics/"
      },
      {
        "label": "Capturing ideas",
        "link": "/work/ideas/"
      },
      {
        "label": "Researching an idea with an agent",
        "link": "/work/research/"
      },
      {
        "label": "Validating: go, park or remove",
        "link": "/work/validate/"
      },
      {
        "label": "Planning and breaking down",
        "link": "/work/plan/"
      },
      {
        "label": "Agents doing the work",
        "link": "/work/build/"
      },
      {
        "label": "Finishing and learning",
        "link": "/work/done/"
      },
      {
        "label": "Scrum or Kanban with ShipLean",
        "link": "/work/cadence/"
      }
    ]
  },
  {
    "label": "Inspection",
    "items": [
      {
        "label": "Agent inspection overview",
        "link": "/inspection/overview/"
      },
      {
        "label": "How agent inspection works",
        "link": "/inspection/how-it-works/"
      },
      {
        "label": "Read a run",
        "link": "/inspection/reading-a-run/"
      },
      {
        "label": "Turn on agent inspection",
        "link": "/inspection/turn-on/"
      },
      {
        "label": "Collector reference configs",
        "link": "/inspection/collector/"
      },
      {
        "label": "Set up inspection for a company",
        "link": "/inspection/company-setup/"
      },
      {
        "label": "Set up Claude Code",
        "link": "/inspection/claude-code/"
      },
      {
        "label": "Set up Codex CLI",
        "link": "/inspection/codex-cli/"
      },
      {
        "label": "Set up Cursor",
        "link": "/inspection/cursor/"
      },
      {
        "label": "Privacy",
        "link": "/inspection/privacy/"
      },
      {
        "label": "Troubleshooting: my run does not show",
        "link": "/inspection/troubleshooting/"
      }
    ]
  },
  {
    "label": "Reference",
    "items": [
      {
        "label": "Glossary",
        "link": "/reference/glossary/"
      },
      {
        "label": "REST API",
        "link": "/reference/api/"
      },
      {
        "label": "Release notes",
        "link": "/reference/releases/"
      }
    ]
  }
] satisfies StarlightUserConfig['sidebar'];

