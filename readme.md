# Alfred Claude & Codex Projects

Alfred workflow for quickly jumping into recent Claude Code and Codex projects, and for opening Jira tickets.

Type `clp` to see a fuzzy-searchable list of your recent Claude Code projects, sorted by last used. Hit Enter to open iTerm in that directory and automatically start `claude`.

Type `cxp` for the same experience with projects from your recent Codex sessions. Hit Enter to open iTerm in that directory and automatically start `codex`.

Type `j BUB-788` to open that Jira ticket on `eliatlas.atlassian.net`. Type `j` alone to pick a project, then type the ticket number.

## Install

1. Download `ClaudeProjects.alfredworkflow`
2. Double-click to install in Alfred

## Usage

- `clp` — list all recent Claude Code projects
- `clp <query>` — fuzzy filter by project name or path (matches any path segment)
- `cxp` — list all recent Codex projects
- `cxp <query>` — fuzzy filter Codex projects by name or path
- `Enter` — open iTerm in the selected directory and start Claude Code or Codex, according to the keyword
- `Cmd+Enter` — reveal the selected project in Finder
- `Alt+Enter` — copy the selected project path
- `j <key>` — open a Jira ticket; accepts `BUB-788`, `bub 788`, a pasted Jira URL, or text containing a key
- `j` — list Jira projects (APPA, BUB, CAN, HUNT, MART, NEU, TIL); Enter fills in `BUB-`, then type the number

## How it works

Zero configuration. The workflow reads `~/.claude/projects/` and `~/.codex/sessions/`, extracts the real working directory from session JSONL files, and keeps the two project lists separate. There is no manual project list to maintain.

Projects are sorted by the last modification time of their session data.

Both keywords start the selected CLI directly in a new iTerm window. An interactive login zsh loads your usual PATH and changes to the project directory. Exiting the CLI ends that terminal session.

## Requirements

- [Alfred](https://www.alfredapp.com/) with Powerpack
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) (for the project data)
- [Codex CLI](https://developers.openai.com/codex/cli/)
- [iTerm2](https://iterm2.com/)
- Python 3 (uses `/usr/bin/python3`)

## Development

The source files:

- `info.plist` — Alfred workflow definition
- `claude_projects.py` — Script Filter that extracts recent projects
- `jira.js` — Script Filter for `j` (JavaScript for Automation, built into macOS); edit `PROJECTS` there when a Jira project is added

To rebuild the `.alfredworkflow` bundle:

```bash
zip -j ClaudeProjects.alfredworkflow info.plist claude_projects.py jira.js
```
