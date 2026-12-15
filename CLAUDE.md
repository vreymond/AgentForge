# AgentForge

An open-source desktop application to easily create, configure, validate, and install custom AI agents across multiple AI platforms.

AgentForge is a deterministic configuration file generator that runs entirely locally. The first version targets Claude Code agents only, but the architecture must leave room for other platforms.

Current state: project structure and documentation only. No application code, dependencies or commands exist yet.

## Planned stack

Electron, electron-vite, Vue 3, strict TypeScript, Tailwind CSS, shadcn-vue, Lucide, Zod, YAML, Vitest, ESLint, Prettier, electron-builder. Target platforms: Windows, Linux, macOS.

## Layout

- `src/main/`: Electron main process and file system access
- `src/preload/`: secure IPC bridge
- `src/renderer/`: Vue interface
- `src/shared/`: types, validation and business logic, independent of Electron and Vue
- `tests/`: tests
- `docs/`: documentation

## Principles

- Write code, documentation and the user interface in English.
- Keep generation logic pure: the same input always produces the same output.
- Do not add AI models, AI APIs, telemetry, a backend or a database.
- Keep `contextIsolation` and `sandbox` on and `nodeIntegration` off; expose a minimal, validated IPC API.
- Treat user input and imported files as untrusted. Never overwrite user files silently.
- Never commit secrets.
