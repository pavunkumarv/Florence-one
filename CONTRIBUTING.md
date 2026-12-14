# Florence One - Contributing Guide

Thank you for your interest in contributing to Florence One! This document provides guidelines and information about contributing to this project.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally
3. **Set up the development environment** following the README
4. **Create a feature branch** from `develop`
5. **Make your changes** and write tests
6. **Submit a pull request** to `develop`

## 📋 Development Workflow

### Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feature/short-description` | `feature/kanban-board` |
| Bug Fix | `fix/short-description` | `fix/login-redirect` |
| Hotfix | `hotfix/short-description` | `hotfix/auth-token-expiry` |
| Chore | `chore/short-description` | `chore/update-dependencies` |

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add kanban board drag and drop
fix: resolve token refresh race condition
docs: update API documentation
style: format auth controller
refactor: extract notification service
test: add project creation tests
chore: update Spring Boot to 3.3
```

### Pull Request Process

1. Update documentation if adding new features
2. Add tests for new functionality
3. Ensure all tests pass
4. Update the changelog
5. Request review from at least one maintainer
6. Squash commits before merge

## 🏗️ Architecture Guidelines

- Follow the modular monolith structure
- Each module has its own `controller/`, `service/`, `dto/`, `entity/`, `repository/`
- Use DTOs for API responses — never expose entities directly
- Write integration tests for all API endpoints
- Use Spring Events for cross-module communication

## 🎨 Frontend Guidelines

- Use TypeScript strictly (no `any` types)
- Follow the component structure in `src/features/`
- Use Tailwind CSS with the design system tokens
- Write Storybook stories for shared components
- Use React Query for server state management

## 📄 License

By contributing, you agree that your contributions will be licensed under the project's license.
