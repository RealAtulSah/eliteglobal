# Git Tracking Rule for Agents

You MUST strictly follow this rule during this project:

1. **Auto-Commit at the End of Sessions**: Before ending your session or completing a significant task (especially if you modify files directly without user permission like in a background process), you MUST use `git add .` and `git commit -m "Agent update: [brief description of changes]"` to save your work. 
2. **Never leave Untracked Files**: If you create new components, pages, images, or any other files, ensure they are committed to git immediately so the user doesn't lose track of history.
3. **Be Transparent**: If you modify a component that you weren't explicitly asked to rewrite (e.g. replacing an entire file's UI layout), YOU MUST INFORM THE USER and explain why you did it, and ensure they have a git commit to fall back on if they dislike it.

The user has previously experienced data loss and silent destructive overwrites from agents in this project. You must ensure all code is tracked in Git so the user can use `git log` and `git restore` easily.
