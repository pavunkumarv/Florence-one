# 🏛️ Florence One

### *One Ecosystem. Multiple Possibilities.*

> A unified business ecosystem that connects people, manages work, automates operations, and grows businesses.

![Dashboard Reference](docs/ui-reference/dashboard-reference.jpg)

---

## 📋 Table of Contents

- [Vision](#-vision)
- [Brand Identity](#-brand-identity)
- [Problem Statement](#-problem-statement)
- [Target Users](#-target-users)
- [Platform Architecture](#-platform-architecture)
- [Three Major Components](#-three-major-components)
- [Complete Module Breakdown](#-complete-module-breakdown)
- [UI/UX Design System](#-uiux-design-system)
- [Application Navigation](#-application-navigation)
- [Screen-by-Screen Specification](#-screen-by-screen-specification)
- [Technology Stack](#-technology-stack)
- [Database Design](#-database-design)
- [API Architecture](#-api-architecture)
- [AI Intelligence Layer](#-ai-intelligence-layer)
- [Business Model & Pricing](#-business-model--pricing)
- [Security & Compliance](#-security--compliance)
- [MVP Scope](#-mvp-scope)
- [Development Roadmap](#-development-roadmap)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Team Structure](#-team-structure)
- [Go-to-Market Strategy](#-go-to-market-strategy)
- [Long-term Ecosystem](#-long-term-ecosystem)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Vision

Build a **global multi-product SaaS company** offering an integrated business collaboration and project delivery platform. The initial application allows businesses to manage organizations, employees, customers, requirements, projects, tasks, and approvals. An integrated AI layer automates repetitive workflows, generates tasks, analyzes requirements, and identifies project risks. A future professional marketplace connects businesses with developers, freelancers, and service providers.

**Product Category:** Business Management + Project Management + AI + Professional Marketplace

**Core Concept:** An all-in-one digital platform that connects businesses, customers, software engineers, freelancers, and service providers — managing everything from customer requirement to final delivery.

---

## 🏷️ Brand Identity

| Attribute | Value |
|-----------|-------|
| **Brand Name** | Florence One |
| **Tagline** | One Ecosystem. Multiple Possibilities. |
| **Primary Color** | `#0b3d2e` (Deep Forest Green) |
| **Secondary Color** | `#fff8ef` (Warm Cream) |
| **Accent Green** | `#1a6b4a` (Emerald) |
| **Accent Gold** | `#c8a96e` (Muted Gold) |
| **Success** | `#22c55e` (Green) |
| **Warning** | `#f59e0b` (Amber) |
| **Danger** | `#ef4444` (Red) |
| **Info** | `#3b82f6` (Blue) |
| **Typography** | Inter (Primary), JetBrains Mono (Code) |
| **Logo Style** | Geometric cross/plus icon — representing connection & ecosystem |
| **Domain** | florence-one.it |

---

## 🔥 Problem Statement

Companies today struggle with:

| # | Problem | Florence One Solution |
|---|---------|----------------------|
| 1 | Multiple disconnected tools for daily operations | Single unified platform |
| 2 | Client–developer communication gaps | Integrated client portal with real-time updates |
| 3 | Incomplete or misunderstood project requirements | AI-powered requirement analysis |
| 4 | Difficulty monitoring employee workloads | Workload analyzer & dashboards |
| 5 | Project delays and scope creep | Smart change request management |
| 6 | Finding reliable professionals | Professional marketplace |
| 7 | Freelancers struggling to find genuine opportunities | Verified opportunity listings |
| 8 | AI not integrated into actual workflows | Embedded AI throughout the workflow |

---

## 👥 Target Users

| User Type | What They Do | Priority |
|-----------|-------------|----------|
| **Company Owners** | Manage businesses, employees, and operations | 🔴 MVP |
| **Project Managers** | Manage projects, teams, and deliverables | 🔴 MVP |
| **Software Engineers** | Work on assigned development tasks | 🔴 MVP |
| **Clients** | Submit requirements and review delivery | 🔴 MVP |
| **Platform Administrators** | Manage the entire ecosystem | 🔴 MVP |
| **Individual Users** | Manage personal work and access services | 🟡 Phase 2 |
| **Freelancers** | Discover and complete projects | 🟢 Phase 3 |
| **Service Providers** | Offer professional services | 🟢 Phase 3 |

**Initial Focus:** Small software companies and agencies (5–50 employees)

---

## 🏗️ Platform Architecture

```mermaid
graph TD
    subgraph "Client Layer"
        A[React + TypeScript SPA]
        B[Mobile Web - PWA]
    end

    subgraph "API Gateway"
        C[Spring Boot REST API]
        D[WebSocket Server]
    end

    subgraph "Security"
        E[Spring Security + JWT]
        F[OAuth2 - Google SSO]
        G[RBAC Engine]
    end

    subgraph "Business Modules"
        H[Auth Service]
        I[Organization Service]
        J[Project Service]
        K[Task Service]
        L[Client Service]
        M[Communication Service]
        N[Notification Service]
        O[Billing Service]
        P[Analytics Service]
        Q[Admin Service]
    end

    subgraph "AI Layer - Python"
        R[Requirement Analyzer]
        S[Task Generator]
        T[Scope Analyzer]
        U[Workload Analyzer]
        V[Report Generator]
        W[AI Assistant]
    end

    subgraph "Data Layer"
        X[(PostgreSQL)]
        Y[(Redis Cache)]
        Z[(S3 Object Storage)]
    end

    A --> C
    A --> D
    B --> C
    C --> E
    C --> H & I & J & K & L & M & N & O & P & Q
    C --> R & S & T & U & V & W
    H & I & J & K & L --> X
    M & N --> Y
    C --> Z
```

**Architecture Style:** Modular Monolith (Phase 1) → Microservices (Phase 3+)

---

## 🧩 Three Major Components

### A. Business Workspace
> Manage companies, projects, employees, customers, documents, and business activities.

Core operational hub where all day-to-day business management happens. Includes organization setup, employee management, project tracking, task assignment, client communication, and document management.

### B. AI Intelligence
> Automate repetitive work, analyze requirements, generate tasks, and identify project risks.

AI is embedded into the actual workflow — not just a chatbot. It analyzes client requirements, generates structured tasks, identifies scope changes, predicts delays, and generates reports automatically.

### C. Professional Marketplace *(Phase 3)*
> Connect companies with developers, freelancers, and service providers.

A curated marketplace initially focused on software developers and IT services, later expanding to other industries. Includes profiles, proposals, contracts, ratings, and payment integration.

---

## 📦 Complete Module Breakdown

### Module A: Authentication & User Management

| Feature | Description | Priority |
|---------|-------------|----------|
| User Registration | Email + password signup with validation | 🔴 MVP |
| User Login | Secure login with JWT tokens | 🔴 MVP |
| Email Verification | OTP or link-based email confirmation | 🔴 MVP |
| Password Reset | Secure password recovery flow | 🔴 MVP |
| Google Sign-In | OAuth2-based Google SSO | 🔴 MVP |
| User Profiles | Name, avatar, bio, contact info, timezone | 🔴 MVP |
| Profile Pictures | Upload and crop avatar images | 🔴 MVP |
| Account Settings | Email, password, notification preferences | 🔴 MVP |
| Role-Based Access Control | Granular permission system | 🔴 MVP |
| Multi-Org Membership | Users can belong to multiple organizations | 🔴 MVP |
| Session Management | Active sessions, force logout, device tracking | 🔴 MVP |
| Two-Factor Auth (2FA) | TOTP-based 2FA | 🟡 Phase 2 |

**Acceptance Criteria:**
- Registration must validate email format, password strength (min 8 chars, 1 upper, 1 number, 1 special)
- JWT access tokens expire in 15 minutes; refresh tokens in 7 days
- Email verification must be completed within 24 hours
- Google SSO must create/link accounts seamlessly
- Failed login attempts are rate-limited (5 attempts → 15-min lockout)

---

### Module B: Organization Management

| Feature | Description | Priority |
|---------|-------------|----------|
| Create Organization | Company name, industry, size, logo, description | 🔴 MVP |
| Update Organization | Edit company details and branding | 🔴 MVP |
| Invite Employees | Email-based invitation system | 🔴 MVP |
| Department Management | Create/manage departments | 🔴 MVP |
| Team Creation | Form teams within organizations | 🔴 MVP |
| Role & Permission Assignment | Assign org-level roles | 🔴 MVP |
| Employee Management | View, edit, deactivate members | 🔴 MVP |
| Organization Settings | Branding, timezone, defaults | 🔴 MVP |
| Organization Subscription | Plan management, billing | 🟡 Phase 2 |
| Employee Activity Tracking | Login times, task completion | 🟡 Phase 2 |

**Organization Roles:**
| Role | Permissions |
|------|------------|
| Owner | Full access, billing, delete org |
| Admin | Manage members, projects, settings |
| Manager | Manage assigned projects and teams |
| Member | View projects, work on assigned tasks |
| Viewer | Read-only access to assigned projects |

**Acceptance Criteria:**
- Organization creation requires unique name and valid industry
- Invitations expire after 7 days; resend capability available
- Owner cannot be removed; ownership can only be transferred
- Each organization has isolated data — zero cross-org data leakage
- Department hierarchy supports up to 3 levels of nesting

---

### Module C: Project Management

| Feature | Description | Priority |
|---------|-------------|----------|
| Create Project | Name, description, type, budget, deadline | 🔴 MVP |
| Assign Project Manager | Designate PM with elevated project permissions | 🔴 MVP |
| Add Clients | Link client contacts to projects | 🔴 MVP |
| Add Team Members | Assign developers and stakeholders | 🔴 MVP |
| Project Objectives | Define and track key objectives | 🔴 MVP |
| Budget Management | Set and track project budgets | 🔴 MVP |
| Deadline Management | Set project deadlines with alerts | 🔴 MVP |
| Milestone Creation | Define key delivery milestones | 🔴 MVP |
| Project Status Tracking | Active, On Hold, Completed, Cancelled | 🔴 MVP |
| Document Upload | Attach project documents | 🔴 MVP |
| Activity History | Full audit trail of project changes | 🔴 MVP |
| Completion Reports | Auto-generated project summaries | 🟡 Phase 2 |

**Project Statuses:**
`Draft` → `Planning` → `Active` → `On Hold` → `In Review` → `Completed` → `Archived`

**Acceptance Criteria:**
- Projects must belong to exactly one organization
- Budget supports multiple currencies (INR, USD, EUR)
- Deadlines trigger automated notifications at 7d, 3d, 1d before due
- Milestones are displayed in Gantt-style timeline view
- Activity history is immutable and timestamped

---

### Module D: Task Management

| Feature | Description | Priority |
|---------|-------------|----------|
| Create Tasks | Title, description, type, priority | 🔴 MVP |
| Subtasks | Nested task hierarchy (up to 3 levels) | 🔴 MVP |
| Assign Developers | Single or multiple assignees | 🔴 MVP |
| Priority Levels | Critical, High, Medium, Low | 🔴 MVP |
| Deadlines | Due date and estimated hours | 🔴 MVP |
| Task Status | Backlog → To Do → In Progress → In Review → Completed | 🔴 MVP |
| Descriptions | Rich text with markdown support | 🔴 MVP |
| File Attachments | Upload files to tasks | 🔴 MVP |
| Comments | Threaded discussions on tasks | 🔴 MVP |
| Time Tracking | Log time spent on tasks | 🔴 MVP |
| Kanban Board | Drag-and-drop board view | 🔴 MVP |
| Calendar View | Tasks displayed on calendar | 🔴 MVP |
| List View | Sortable and filterable table view | 🔴 MVP |
| Task Dependencies | Blocking and blocked-by relationships | 🟡 Phase 2 |
| Task Labels/Tags | Custom categorization | 🟡 Phase 2 |

**Task Statuses:**
```
Backlog → To Do → In Progress → In Review → Completed
```

**Task Types:** `Feature` | `Bug` | `Enhancement` | `Research` | `Documentation` | `Design` | `Testing`

**Acceptance Criteria:**
- Kanban board supports drag-and-drop status changes
- Status transitions are validated (e.g., can't move from Backlog to Completed directly)
- Time tracking supports start/stop timer and manual entry
- Subtasks roll up completion percentage to parent task
- Maximum 100 tasks per project in free plan

---

### Module E: Client Management

| Feature | Description | Priority |
|---------|-------------|----------|
| Client Registration | Company/individual client profiles | 🔴 MVP |
| Client Invitations | Email-based client portal access | 🔴 MVP |
| Client Profiles | Contact info, company, industry | 🔴 MVP |
| Assign to Projects | Link clients to specific projects | 🔴 MVP |
| Requirement Submission | Structured requirement forms | 🔴 MVP |
| Document Sharing | Secure document exchange | 🔴 MVP |
| Progress Visibility | Client-facing project dashboard | 🔴 MVP |
| Feedback Submission | Structured feedback forms | 🔴 MVP |
| Design Approvals | Approve/reject design deliverables | 🔴 MVP |
| Deliverable Approvals | Sign-off on completed work | 🔴 MVP |
| Change Requests | Submit scope changes | 🔴 MVP |
| Communication History | Full chat/email history with client | 🟡 Phase 2 |

**Client Portal View:**
Clients see a simplified view of their projects with:
- Project status and completion percentage
- Pending approvals requiring their action
- Upcoming milestones
- Recent activities
- Shared documents
- Requirement submission forms

**Acceptance Criteria:**
- Clients NEVER see internal team discussions, employee details, or financial data
- Requirement submissions support text, file uploads, and structured forms
- Approvals have three states: Pending, Approved, Rejected (with comments)
- Change requests automatically trigger scope analysis workflow

---

### Module F: Communication & Collaboration

| Feature | Description | Priority |
|---------|-------------|----------|
| Project Discussions | Threaded conversations per project | 🔴 MVP |
| Direct Messages | 1:1 messaging between users | 🟡 Phase 2 |
| Team Conversations | Group chats for teams | 🟡 Phase 2 |
| Task Comments | Threaded comments on tasks | 🔴 MVP |
| File Sharing | Share files in conversations | 🔴 MVP |
| Notifications | In-app notification center | 🔴 MVP |
| @Mentions | Mention users in comments/discussions | 🔴 MVP |
| Announcements | Organization-wide announcements | 🟡 Phase 2 |
| Email Notifications | Configurable email alerts | 🔴 MVP |
| Real-time Updates | Live activity feed via WebSocket | 🔴 MVP |

> **Note:** Video meetings and email services will use third-party integrations (Zoom/Google Meet, SendGrid/SES) in Phase 1.

---

### Module G: AI Intelligence

> **Major product differentiator** — AI is embedded into actual workflows, not provided as a standalone chatbot.

| AI Feature | Function | Priority |
|-----------|----------|----------|
| Requirement Analyzer | Parse and structure client requirements | 🟡 Phase 2 |
| Task Generator | Convert requirements into task lists | 🟡 Phase 2 |
| Meeting Assistant | Generate summaries and action items | 🟡 Phase 2 |
| Scope Analyzer | Compare original vs. new requirements | 🟡 Phase 2 |
| Deadline Assistant | Predict and flag potential delays | 🟡 Phase 2 |
| Workload Analyzer | Identify overloaded team members | 🟡 Phase 2 |
| Report Generator | Generate project status reports | 🟡 Phase 2 |
| AI Assistant | Natural language Q&A about projects | 🟡 Phase 2 |

**Example AI Workflow:**

```
Client submits: "I want an e-commerce website with login, shopping cart, 
payment and order tracking."

AI generates structured requirements:
├── 1. Customer registration and login
├── 2. Product catalogue with search and filters
├── 3. Shopping cart with quantity management
├── 4. Payment integration (Stripe/Razorpay)
├── 5. Order tracking with status updates
└── 6. Admin dashboard for inventory management

AI estimates:
├── Estimated effort: 320 hours
├── Suggested team size: 3 developers
├── Recommended timeline: 8 weeks
└── Risk factors: Payment integration complexity
```

> ⚠️ **Critical Rule:** AI-generated estimates and decisions must ALWAYS be reviewed by authorized users before being sent to clients.

---

### Module H: Smart Change Request Management

> One of the most important differentiating features.

**Change Request Workflow:**

```mermaid
sequenceDiagram
    participant Client
    participant System
    participant AI
    participant PM as Project Manager

    Client->>System: Submit change request
    System->>AI: Analyze scope impact
    AI->>System: Impact report (cost, timeline, affected tasks)
    System->>PM: Notify with impact analysis
    PM->>System: Review & adjust estimates
    System->>Client: Revised proposal
    Client->>System: Approve / Reject
    System->>System: Update project scope & timeline
```

**Example:**
| Step | Detail |
|------|--------|
| Original scope | 5 features, ₹2,00,000, 6 weeks |
| Client requests | 3 additional features |
| AI analysis | +₹80,000, +3 weeks, affects 4 existing tasks |
| PM review | Adjusts to +₹95,000, +2.5 weeks |
| Client approval | Approved with recorded sign-off |
| System update | Budget, timeline, and tasks automatically updated |

---

### Module I: Professional Marketplace *(Phase 3)*

| Feature | Description |
|---------|-------------|
| Freelancer Registration | Professional profile creation |
| Professional Profiles | Skills, experience, rates, availability |
| Portfolio Uploads | Showcase previous work |
| Company Profiles | Business profile for hiring |
| Opportunity Listings | Post project opportunities |
| Search & Filtering | Find professionals by skill, rate, location |
| Proposal Submission | Apply to opportunities |
| Hiring & Invitations | Direct hire or invite to interview |
| Ratings & Reviews | Mutual review system |
| Contracts | Digital contract management |
| Payment Integration | Escrow and milestone payments |
| Dispute Resolution | Mediation process |

---

### Module J: Analytics & Reporting

**Company Dashboard:**
| Metric | Visualization |
|--------|--------------|
| Total Projects | Stat card with trend |
| Active Projects | Stat card with trend |
| Completed Projects | Stat card with trend |
| Delayed Projects | Stat card with trend (warning) |
| Active Team Members | Stat card with trend |
| Project Overview | Donut chart (On Track / At Risk / Delayed) |
| Upcoming Deadlines | Priority-sorted list with due dates |
| Employee Workload | Bar chart |
| Revenue & Invoices | Line chart |
| Client Satisfaction | NPS score |

**Developer Dashboard:**
| Metric | Visualization |
|--------|--------------|
| Assigned Tasks | Stat card |
| Completed Tasks | Stat card with rate |
| Pending Tasks | Priority-sorted list |
| Deadlines | Calendar view |
| Time Tracking | Weekly bar chart |
| Personal Performance | Trend line |

**Client Dashboard:**
| Metric | Visualization |
|--------|--------------|
| Project Status | Status badge |
| Completion % | Progress bar |
| Pending Approvals | Action list |
| Upcoming Milestones | Timeline |
| Recent Activities | Activity feed |

---

### Module K: Subscription & Billing *(Phase 2)*

| Feature | Description |
|---------|-------------|
| Free & Paid Plans | Tiered subscription model |
| Monthly/Yearly Billing | With yearly discount |
| Subscription Upgrades | Self-service plan changes |
| Cancellation | With data retention period |
| Payment History | Full transaction log |
| Invoices | Auto-generated PDF invoices |
| Usage Limits | Plan-based feature limits |
| AI Credits | Token-based AI usage |
| Organization Billing | Centralized org billing |
| Marketplace Fees | Transaction commission |

---

### Module L: Super Administrator Dashboard

| Feature | Description |
|---------|-------------|
| Platform Analytics | Total users, companies, revenue |
| User Management | Search, view, suspend accounts |
| Organization Management | Monitor all organizations |
| Subscription Monitoring | Active plans, revenue, churn |
| Marketplace Monitoring | Transactions, disputes |
| Payment Monitoring | Revenue, refunds, payouts |
| Abuse Management | Report handling, account actions |
| System Configuration | Feature flags, maintenance mode |
| Audit Logs | Platform-wide activity logs |

---

## 🎨 UI/UX Design System

### Color Palette

```
Primary Colors:
┌─────────────────────────────────────────────┐
│ Deep Forest Green    #0b3d2e   (Sidebar, Buttons, Headers)
│ Warm Cream           #fff8ef   (Background, Cards)
│ Pure White           #ffffff   (Card backgrounds, inputs)
│ Off White            #f5f0e8   (Subtle backgrounds)
└─────────────────────────────────────────────┘

Accent Colors:
┌─────────────────────────────────────────────┐
│ Emerald Green        #1a6b4a   (Hover states, links)
│ Light Green          #e8f5e9   (Success backgrounds)
│ Muted Gold           #c8a96e   (Highlights, badges)
│ Warm Amber           #f59e0b   (Warning states)
└─────────────────────────────────────────────┘

Status Colors:
┌─────────────────────────────────────────────┐
│ In Progress          #3b82f6   (Blue)
│ On Hold              #f59e0b   (Amber)
│ Completed            #22c55e   (Green)
│ At Risk              #ef4444   (Red)
│ In Review            #8b5cf6   (Purple)
│ Backlog              #6b7280   (Gray)
└─────────────────────────────────────────────┘

Text Colors:
┌─────────────────────────────────────────────┐
│ Primary Text         #1a1a1a   (Headings, body)
│ Secondary Text       #6b7280   (Descriptions, labels)
│ Muted Text           #9ca3af   (Timestamps, hints)
│ Sidebar Text         #d1d5db   (Navigation items)
│ Sidebar Active       #ffffff   (Active nav item)
└─────────────────────────────────────────────┘
```

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| H1 (Page Title) | Inter | 700 (Bold) | 28px |
| H2 (Section Title) | Inter | 600 (Semi-Bold) | 22px |
| H3 (Card Title) | Inter | 600 | 18px |
| Body | Inter | 400 (Regular) | 14px |
| Small | Inter | 400 | 12px |
| Button | Inter | 500 (Medium) | 14px |
| Code | JetBrains Mono | 400 | 13px |
| Nav Item | Inter | 500 | 14px |

### Component Design Tokens

```
Border Radius:
  - Cards:          16px
  - Buttons:        12px
  - Inputs:         10px
  - Badges:         20px (pill)
  - Avatars:        50% (circle)

Shadows:
  - Card:           0 1px 3px rgba(0,0,0,0.08)
  - Elevated:       0 4px 12px rgba(0,0,0,0.1)
  - Modal:          0 8px 24px rgba(0,0,0,0.15)
  - Sidebar:        2px 0 8px rgba(0,0,0,0.05)

Spacing:
  - Base unit:      4px
  - Page padding:   24px
  - Card padding:   20px
  - Card gap:       16px
  - Section gap:    24px
  - Sidebar width:  260px
  - Header height:  64px
```

### Key UI Components (from reference design)

#### 1. Sidebar Navigation
- **Background:** `#0b3d2e` (Deep Forest Green)
- **Width:** 260px fixed
- **Logo:** Florence One brand mark + text at top
- **Search Bar:** Full-width search with `⌘K` shortcut hint
- **Nav Groups:** Collapsible sections with icons
- **Active Item:** Cream/white highlight pill with white text
- **Inactive Items:** Muted green-gray text
- **Notification Badge:** Red dot on items with pending notifications

#### 2. Stat Cards (Dashboard)
- **Background:** `#fff8ef` with subtle border
- **Layout:** Icon left, number + label center, trend badge right
- **Trend Badge:** Green for positive (`↑ +12%`), red for negative (`↓ -5%`)
- **Icons:** Circular icon containers with green tint

#### 3. Project Overview Chart
- **Type:** Donut chart
- **Center Text:** Large percentage + "On Track" label
- **Legend:** Inline with percentages
- **Colors:** Green (On Track), Amber (At Risk), Red (Delayed)

#### 4. Upcoming Deadlines Card
- **Priority Badges:** Red (High), Amber (Medium), Green (Low)
- **Info:** Project name, ID, due date
- **Icons:** Color-coded priority indicators

#### 5. AI Promo Card
- **Background:** Gradient green
- **Content:** Headline, description, CTA button
- **Illustration:** AI robot character
- **Purpose:** Highlight AI features and drive adoption

#### 6. Projects Table
- **Columns:** Project Name, Client, Progress, Status, Deadline, Team, Actions
- **Progress Bar:** Filled bar with percentage
- **Status Badges:** Color-coded pills (In Progress, On Hold, Completed, In Review)
- **Team Avatars:** Stacked circular avatars with "+N" overflow
- **Actions:** Three-dot menu (⋯) for each row
- **Row Hover:** Subtle cream highlight

---

## 🧭 Application Navigation

```
Florence One
│
├── 📊 Dashboard
│     └── Overview with stats, charts, deadlines, project table
│
├── 🏢 Workspace
│     ├── My Organizations
│     ├── Teams
│     └── Employees
│
├── 📁 Projects
│     ├── All Projects
│     ├── Milestones
│     ├── Tasks
│     └── Calendar
│
├── 👤 Clients
│     ├── Client Directory
│     ├── Requirements
│     └── Approvals
│
├── 💬 Communication
│     ├── Messages
│     ├── Discussions
│     └── 🔴 Notifications
│
├── 🤖 AI Assistant
│     ├── AI Workspace
│     ├── Meeting Notes
│     └── Reports
│
├── 🏪 Marketplace
│     ├── Find Professionals
│     └── Opportunities
│
├── 💰 Finance
│     ├── Subscriptions
│     ├── Invoices
│     └── Payments
│
└── ⚙️ Settings
      ├── Profile
      ├── Permissions
      └── Organization Settings
```

> **Permission-Aware Navigation:** Different user roles see different navigation items. Clients see only their project views, not internal management tools.

### Role-Based Navigation Visibility

| Nav Section | Owner | Admin | Manager | Member | Client |
|-------------|-------|-------|---------|--------|--------|
| Dashboard | ✅ Full | ✅ Full | ✅ Team | ✅ Personal | ✅ Client view |
| Workspace | ✅ | ✅ | ✅ Limited | ❌ | ❌ |
| Projects | ✅ | ✅ | ✅ Assigned | ✅ Assigned | ✅ Own projects |
| Clients | ✅ | ✅ | ✅ Assigned | ❌ | ❌ |
| Communication | ✅ | ✅ | ✅ | ✅ | ✅ Limited |
| AI Assistant | ✅ | ✅ | ✅ | ✅ Limited | ❌ |
| Marketplace | ✅ | ✅ | ✅ | ✅ | ❌ |
| Finance | ✅ | ✅ Billing | ❌ | ❌ | ❌ |
| Settings | ✅ | ✅ | ✅ Limited | ✅ Profile | ✅ Profile |

---

## 📱 Screen-by-Screen Specification

### 1. Authentication Screens

#### 1.1 Login Page
- **Layout:** Split screen — left: brand illustration + tagline; right: login form
- **Fields:** Email, Password
- **Buttons:** "Sign In" (primary), "Sign in with Google" (secondary)
- **Links:** "Forgot Password?", "Create Account"
- **Background:** `#fff8ef` with subtle pattern

#### 1.2 Registration Page
- **Fields:** Full Name, Email, Password, Confirm Password
- **Options:** "Sign up with Google"
- **Checkbox:** Terms of Service and Privacy Policy agreement
- **Post-signup:** Email verification screen

#### 1.3 Email Verification
- **Layout:** Centered card with email icon
- **Content:** "Check your email" message, resend button (60s cooldown)
- **Input:** 6-digit OTP field

#### 1.4 Forgot Password
- **Step 1:** Email input → "Send Reset Link"
- **Step 2:** OTP verification
- **Step 3:** New password + confirmation

#### 1.5 Onboarding Flow (Post-Registration)
- **Step 1:** Select role (Company Owner / Employee / Freelancer / Client)
- **Step 2:** Create organization OR join via invitation code
- **Step 3:** Invite team members (skippable)
- **Step 4:** Dashboard tour overlay

---

### 2. Dashboard Screen

Based on the reference design:

```
┌──────────────────────────────────────────────────────────────────────┐
│ [Sidebar - 260px]  │  🔍 Search anything...        ⌘K  🔔  👤 SA ▾ │
│                    │─────────────────────────────────────────────────│
│  Florence One      │                                                │
│  🔍 Search...      │  🖼️ Good morning, Super Admin!                │
│                    │  Here's what's happening with your projects.   │
│  ■ Dashboard       │                                   [This Month▾]│
│                    │─────────────────────────────────────────────────│
│  🏢 Workspace    ▾ │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐          │
│    My Organizations│  │  12  │ │  8   │ │  2   │ │  24  │          │
│    Teams           │  │Total │ │Compl.│ │Delay │ │Team  │          │
│    Employees       │  │↑+12% │ │↑+8%  │ │↓-5%  │ │↑+4%  │          │
│                    │  └──────┘ └──────┘ └──────┘ └──────┘          │
│  📁 Projects     ▾ │─────────────────────────────────────────────────│
│    All Projects    │  ┌─── Project Overview ──┐ ┌─ Deadlines ─┐ ┌──┐│
│    Milestones      │  │                       │ │ E-commerce   │ │AI││
│    Tasks           │  │    ◉ 75% On Track     │ │ Dashboard UI │ │  ││
│    Calendar        │  │    ○ 15% At Risk      │ │ API Integr.  │ │  ││
│                    │  │    ○ 10% Delayed       │ │              │ │  ││
│  👤 Clients      ▾ │  └───────────────────────┘ └──────────────┘ └──┘│
│    Client Directory│─────────────────────────────────────────────────│
│    Requirements    │  Projects Table                                 │
│    Approvals       │  ┌───────────┬────────┬────┬────────┬─────┬───┐│
│                    │  │ Name      │ Client │Prog│ Status │ Due │ 👥││
│  💬 Communication▾ │  │ E-comm    │TechNova│ 80%│In Prog │25Oct│ 👥││
│    Messages        │  │ Mobile App│Innovate│ 45%│On Hold │28Oct│ 👥││
│    Discussions     │  │ AI Dash   │DataMind│100%│Complete│20Oct│ 👥││
│    🔴 Notifications│  │ Corporate │FutureCp│ 30%│In Prog │30Oct│ 👥││
│                    │  │ CRM Upgr  │GrowthHb│ 60%│Review  │2Nov │ 👥││
│  🤖 AI Assistant ▾ │  └───────────┴────────┴────┴────────┴─────┴───┘│
│    AI Workspace    │                                                │
│    Meeting Notes   │                                [+ Create Project]│
│    Reports         │                                                │
│                    │                                                │
│  🏪 Marketplace  ▾ │                                                │
│    Find Professionals                                               │
│    Opportunities   │                                                │
│                    │                                                │
│  💰 Finance      ▾ │                                                │
│    Subscriptions   │                                                │
│    Invoices        │                                                │
│    Payments        │                                                │
│                    │                                                │
│  ⚙️ Settings      ▾ │                                                │
│    Profile         │                                                │
│    Permissions     │                                                │
│    Org Settings    │                                                │
└────────────────────┴────────────────────────────────────────────────┘
```

---

### 3. Workspace Screens

#### 3.1 My Organizations
- **View:** Card grid of organizations user belongs to
- **Card Info:** Logo, name, role, member count, plan
- **Actions:** Create New, Switch Active Org
- **Empty State:** Illustration + "Create your first organization"

#### 3.2 Teams
- **View:** Card grid of teams
- **Card Info:** Team name, member avatars, project count
- **Actions:** Create Team, Edit, Add Members

#### 3.3 Employees
- **View:** Searchable table with filters
- **Columns:** Avatar, Name, Role, Department, Team, Status, Actions
- **Filters:** Department, Role, Status
- **Actions:** Invite Employee, Edit, Deactivate

---

### 4. Project Screens

#### 4.1 All Projects
- **Views:** Grid (cards) | List (table) — toggle
- **Card:** Project name, client, progress bar, status badge, deadline, team avatars
- **Filters:** Status, Client, Date Range, Manager
- **Sort:** Name, Deadline, Progress, Created Date
- **CTA:** "+ Create Project" button (top right, green)

#### 4.2 Project Detail
- **Header:** Project name, status badge, deadline, progress bar
- **Tab Navigation:** Overview | Tasks | Milestones | Documents | Activity | Settings
- **Overview Tab:** Description, objectives, budget, team, client, key metrics
- **Tasks Tab:** Kanban board (default) with view toggle
- **Milestones Tab:** Timeline/Gantt view
- **Documents Tab:** File manager with upload
- **Activity Tab:** Chronological activity feed
- **Settings Tab:** Edit project, permissions, notifications

#### 4.3 Create Project Modal
- **Fields:** Project Name*, Description, Client (dropdown), Start Date*, End Date*, Budget, Currency, Project Manager*
- **Sections:** Details, Team Selection, Initial Milestones
- **Submit:** "Create Project" button

#### 4.4 Milestones
- **View:** Timeline/Gantt chart + List
- **Card:** Milestone name, due date, status, linked tasks count
- **Actions:** Create, Edit, Mark Complete

#### 4.5 Tasks
- **Default View:** Kanban board with columns (Backlog | To Do | In Progress | In Review | Completed)
- **View Toggle:** Kanban | List | Calendar
- **Task Card (Kanban):** Title, priority badge, assignee avatar, due date, subtask count, comment count
- **Drag & Drop:** Between columns to change status
- **Quick Actions:** Right-click context menu

#### 4.6 Task Detail (Slide-over Panel)
- **Header:** Task title, status dropdown, priority badge
- **Body:** Description (rich text), Subtasks checklist, Attachments, Time Tracking
- **Right Panel:** Assignee, Due Date, Priority, Labels, Dependencies
- **Bottom:** Comments section with @mentions

#### 4.7 Calendar
- **View:** Month | Week | Day
- **Events:** Tasks and milestones as colored blocks
- **Click:** Opens task/milestone detail
- **Drag:** Reschedule by dragging

---

### 5. Client Screens

#### 5.1 Client Directory
- **View:** Searchable table
- **Columns:** Avatar, Name, Company, Email, Projects, Status
- **Actions:** Invite Client, View Profile, Assign to Project

#### 5.2 Client Detail
- **Header:** Client name, company, contact info
- **Tabs:** Projects | Requirements | Approvals | Documents | Activity

#### 5.3 Requirements
- **View:** Card list of submitted requirements
- **Status:** Submitted, Under Review, Approved, Rejected
- **Actions:** View Detail, Accept, Reject, Convert to Tasks (AI)

#### 5.4 Approvals
- **View:** Tabbed list (Pending | Approved | Rejected)
- **Card:** Item name, type, submitted by, submitted date, description
- **Actions:** Approve, Reject (with comment), Request Changes

---

### 6. Communication Screens

#### 6.1 Messages *(Phase 2)*
- **Layout:** Sidebar with conversation list | Main chat area
- **Features:** 1:1 and group conversations, file sharing, search

#### 6.2 Discussions
- **View:** Threaded discussion board per project
- **Features:** Create topic, reply, @mentions, file attachments

#### 6.3 Notifications
- **View:** Chronological list with categories
- **Categories:** Tasks, Projects, Approvals, Mentions, System
- **States:** Unread (highlighted) | Read
- **Actions:** Mark as Read, Mark All Read, Settings

---

### 7. AI Assistant Screens *(Phase 2)*

#### 7.1 AI Workspace
- **Layout:** Chat-style interface with context panel
- **Features:** Ask questions about projects, generate reports, analyze data
- **Context:** Select project/team for focused AI responses

#### 7.2 Meeting Notes
- **View:** Card list of meeting records
- **Card:** Meeting title, date, participants, summary preview
- **Actions:** Create, View, Edit, Generate Action Items

#### 7.3 Reports
- **View:** Report template gallery + generated reports
- **Templates:** Project Status, Sprint Summary, Time Report, Client Report
- **Actions:** Generate, Export PDF, Share

---

### 8. Marketplace Screens *(Phase 3)*

#### 8.1 Find Professionals
- **Layout:** Search + Filter sidebar | Professional card grid
- **Card:** Avatar, name, title, skills, rating, hourly rate, availability
- **Filters:** Skill, Rate Range, Rating, Availability, Location

#### 8.2 Opportunities
- **View:** Job listing board
- **Card:** Title, company, budget, duration, skills required, proposals count

---

### 9. Finance Screens *(Phase 2)*

#### 9.1 Subscriptions
- **View:** Current plan card + plan comparison table
- **Actions:** Upgrade, Downgrade, Cancel

#### 9.2 Invoices
- **View:** Sortable table of invoices
- **Columns:** Invoice #, Date, Amount, Status, Actions
- **Actions:** View, Download PDF, Pay

---

### 10. Settings Screens

#### 10.1 Profile Settings
- **Sections:** Avatar, Personal Info, Password Change, Notification Preferences, Connected Accounts

#### 10.2 Permissions
- **View:** Role matrix table
- **Actions:** Create Custom Role, Edit Permissions

#### 10.3 Organization Settings
- **Sections:** General (name, logo, industry), Branding, Billing, Integrations, Danger Zone (delete org)

---

## 🛠️ Technology Stack

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Frontend** | React 18 + TypeScript | Industry standard, strong ecosystem |
| **UI Framework** | Tailwind CSS + shadcn/ui | Rapid development, consistent design |
| **State Management** | Zustand + React Query | Lightweight, excellent caching |
| **Routing** | React Router v6 | Standard SPA routing |
| **Forms** | React Hook Form + Zod | Type-safe validation |
| **Charts** | Recharts | React-native charting |
| **Drag & Drop** | @dnd-kit | Accessible drag & drop for Kanban |
| **Rich Text** | TipTap | Extensible rich text editor |
| **Backend** | Java 21 + Spring Boot 3.x | Enterprise-grade, scalable |
| **API Style** | REST + WebSocket | Simple, well-understood |
| **Authentication** | Spring Security + JWT + OAuth2 | Comprehensive security |
| **Database** | PostgreSQL 16 | Reliable, feature-rich RDBMS |
| **Cache** | Redis 7 | Sessions, real-time, caching |
| **Search** | PostgreSQL Full-Text (→ Elasticsearch later) | Start simple, scale later |
| **File Storage** | AWS S3 / MinIO (dev) | Scalable object storage |
| **Email** | AWS SES / SendGrid | Transactional email |
| **AI Runtime** | Python 3.12 + FastAPI | ML ecosystem, LLM integrations |
| **AI Models** | OpenAI GPT-4 / Google Gemini | Requirement analysis, generation |
| **Real-time** | Spring WebSocket + STOMP | Live notifications, updates |
| **Containerization** | Docker + Docker Compose | Consistent environments |
| **CI/CD** | GitHub Actions | Automated testing & deployment |
| **Deployment** | AWS (ECS/EC2 + RDS + ElastiCache) | Production infrastructure |
| **Monitoring** | Prometheus + Grafana | Observability |
| **Logging** | ELK Stack (Elasticsearch, Logstash, Kibana) | Centralized logging |

---

## 🗄️ Database Design

### Entity Relationship Overview

```mermaid
erDiagram
    users ||--o{ organization_members : belongs_to
    users ||--o{ project_members : assigned_to
    users ||--o{ tasks : assigned_to
    users ||--o{ comments : writes
    users ||--o{ notifications : receives

    organizations ||--o{ organization_members : has
    organizations ||--o{ departments : has
    organizations ||--o{ projects : owns
    organizations ||--o{ clients : has
    organizations ||--o{ subscriptions : subscribes

    departments ||--o{ teams : contains

    teams ||--o{ team_members : has

    projects ||--o{ project_members : has
    projects ||--o{ milestones : has
    projects ||--o{ tasks : has
    projects ||--o{ requirements : has
    projects ||--o{ change_requests : has
    projects ||--o{ attachments : has

    tasks ||--o{ tasks : subtask_of
    tasks ||--o{ comments : has
    tasks ||--o{ attachments : has
    tasks ||--o{ time_entries : has

    clients ||--o{ requirements : submits
    clients ||--o{ approvals : reviews

    requirements ||--o{ approvals : requires
    change_requests ||--o{ approvals : requires
```

### Core Tables

```sql
-- =============================================
-- Users & Authentication
-- =============================================

CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255) UNIQUE NOT NULL,
    password_hash   VARCHAR(255),
    full_name       VARCHAR(100) NOT NULL,
    avatar_url      VARCHAR(500),
    phone           VARCHAR(20),
    timezone        VARCHAR(50) DEFAULT 'UTC',
    email_verified  BOOLEAN DEFAULT FALSE,
    auth_provider   VARCHAR(20) DEFAULT 'LOCAL', -- LOCAL, GOOGLE
    provider_id     VARCHAR(255),
    status          VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE, INACTIVE, SUSPENDED
    last_login_at   TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Organizations
-- =============================================

CREATE TABLE organizations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(100) NOT NULL,
    slug            VARCHAR(100) UNIQUE NOT NULL,
    description     TEXT,
    industry        VARCHAR(50),
    size            VARCHAR(20), -- 1-10, 11-50, 51-200, 201-500, 500+
    logo_url        VARCHAR(500),
    website         VARCHAR(255),
    country         VARCHAR(50),
    timezone        VARCHAR(50) DEFAULT 'UTC',
    owner_id        UUID REFERENCES users(id),
    plan            VARCHAR(20) DEFAULT 'FREE',
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE organization_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    role            VARCHAR(20) NOT NULL, -- OWNER, ADMIN, MANAGER, MEMBER, VIEWER
    department_id   UUID REFERENCES departments(id),
    status          VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE, INVITED, INACTIVE
    invited_email   VARCHAR(255),
    invited_at      TIMESTAMP,
    joined_at       TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    UNIQUE(organization_id, user_id)
);

-- =============================================
-- Departments & Teams
-- =============================================

CREATE TABLE departments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name            VARCHAR(100) NOT NULL,
    description     TEXT,
    parent_id       UUID REFERENCES departments(id),
    head_id         UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE teams (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    department_id   UUID REFERENCES departments(id),
    name            VARCHAR(100) NOT NULL,
    description     TEXT,
    lead_id         UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE team_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    team_id         UUID REFERENCES teams(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    role            VARCHAR(20) DEFAULT 'MEMBER',
    joined_at       TIMESTAMP DEFAULT NOW(),
    UNIQUE(team_id, user_id)
);

-- =============================================
-- Projects
-- =============================================

CREATE TABLE projects (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name            VARCHAR(200) NOT NULL,
    description     TEXT,
    status          VARCHAR(20) DEFAULT 'DRAFT',
    -- DRAFT, PLANNING, ACTIVE, ON_HOLD, IN_REVIEW, COMPLETED, ARCHIVED, CANCELLED
    priority        VARCHAR(10) DEFAULT 'MEDIUM', -- LOW, MEDIUM, HIGH, CRITICAL
    budget          DECIMAL(15,2),
    currency        VARCHAR(3) DEFAULT 'INR',
    start_date      DATE,
    end_date        DATE,
    actual_end_date DATE,
    manager_id      UUID REFERENCES users(id),
    client_id       UUID REFERENCES clients(id),
    progress        INTEGER DEFAULT 0, -- 0-100
    created_by      UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE project_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    role            VARCHAR(20) NOT NULL, -- MANAGER, LEAD, DEVELOPER, DESIGNER, TESTER, VIEWER
    added_at        TIMESTAMP DEFAULT NOW(),
    UNIQUE(project_id, user_id)
);

-- =============================================
-- Milestones
-- =============================================

CREATE TABLE milestones (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    name            VARCHAR(200) NOT NULL,
    description     TEXT,
    due_date        DATE NOT NULL,
    status          VARCHAR(20) DEFAULT 'PENDING', -- PENDING, IN_PROGRESS, COMPLETED, OVERDUE
    completed_at    TIMESTAMP,
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Tasks
-- =============================================

CREATE TABLE tasks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    milestone_id    UUID REFERENCES milestones(id),
    parent_task_id  UUID REFERENCES tasks(id), -- For subtasks
    title           VARCHAR(300) NOT NULL,
    description     TEXT,
    type            VARCHAR(20) DEFAULT 'FEATURE',
    -- FEATURE, BUG, ENHANCEMENT, RESEARCH, DOCUMENTATION, DESIGN, TESTING
    status          VARCHAR(20) DEFAULT 'BACKLOG',
    -- BACKLOG, TODO, IN_PROGRESS, IN_REVIEW, COMPLETED
    priority        VARCHAR(10) DEFAULT 'MEDIUM', -- LOW, MEDIUM, HIGH, CRITICAL
    assignee_id     UUID REFERENCES users(id),
    reporter_id     UUID REFERENCES users(id),
    due_date        DATE,
    estimated_hours DECIMAL(6,2),
    actual_hours    DECIMAL(6,2) DEFAULT 0,
    sort_order      INTEGER DEFAULT 0,
    completed_at    TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE task_labels (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name            VARCHAR(50) NOT NULL,
    color           VARCHAR(7) NOT NULL, -- hex color
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE task_label_assignments (
    task_id         UUID REFERENCES tasks(id) ON DELETE CASCADE,
    label_id        UUID REFERENCES task_labels(id) ON DELETE CASCADE,
    PRIMARY KEY(task_id, label_id)
);

CREATE TABLE task_dependencies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id         UUID REFERENCES tasks(id) ON DELETE CASCADE,
    depends_on_id   UUID REFERENCES tasks(id) ON DELETE CASCADE,
    type            VARCHAR(20) DEFAULT 'BLOCKS', -- BLOCKS, BLOCKED_BY
    UNIQUE(task_id, depends_on_id)
);

-- =============================================
-- Time Tracking
-- =============================================

CREATE TABLE time_entries (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id         UUID REFERENCES tasks(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id),
    hours           DECIMAL(6,2) NOT NULL,
    description     TEXT,
    logged_date     DATE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Clients
-- =============================================

CREATE TABLE clients (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id), -- Linked user account
    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(255) NOT NULL,
    company_name    VARCHAR(100),
    phone           VARCHAR(20),
    avatar_url      VARCHAR(500),
    status          VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE, INVITED, INACTIVE
    invited_at      TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Requirements
-- =============================================

CREATE TABLE requirements (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    client_id       UUID REFERENCES clients(id),
    title           VARCHAR(300) NOT NULL,
    description     TEXT NOT NULL,
    status          VARCHAR(20) DEFAULT 'SUBMITTED',
    -- SUBMITTED, UNDER_REVIEW, APPROVED, REJECTED, CONVERTED
    priority        VARCHAR(10) DEFAULT 'MEDIUM',
    submitted_by    UUID REFERENCES users(id),
    reviewed_by     UUID REFERENCES users(id),
    reviewed_at     TIMESTAMP,
    review_notes    TEXT,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Change Requests
-- =============================================

CREATE TABLE change_requests (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    title           VARCHAR(300) NOT NULL,
    description     TEXT NOT NULL,
    requested_by    UUID REFERENCES users(id),
    status          VARCHAR(20) DEFAULT 'PENDING',
    -- PENDING, ANALYZING, PROPOSAL_SENT, APPROVED, REJECTED, IMPLEMENTED
    impact_summary  TEXT, -- AI-generated impact analysis
    cost_impact     DECIMAL(15,2),
    timeline_impact INTEGER, -- Additional days
    affected_tasks  JSONB, -- Array of affected task IDs
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Approvals
-- =============================================

CREATE TABLE approvals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    entity_type     VARCHAR(30) NOT NULL, -- REQUIREMENT, CHANGE_REQUEST, DELIVERABLE, DESIGN
    entity_id       UUID NOT NULL,
    title           VARCHAR(300) NOT NULL,
    status          VARCHAR(20) DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
    requested_by    UUID REFERENCES users(id),
    reviewed_by     UUID REFERENCES users(id),
    review_comment  TEXT,
    reviewed_at     TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Comments
-- =============================================

CREATE TABLE comments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type     VARCHAR(20) NOT NULL, -- TASK, PROJECT, REQUIREMENT
    entity_id       UUID NOT NULL,
    user_id         UUID REFERENCES users(id),
    content         TEXT NOT NULL,
    parent_id       UUID REFERENCES comments(id), -- For threaded replies
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Attachments
-- =============================================

CREATE TABLE attachments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type     VARCHAR(20) NOT NULL, -- TASK, PROJECT, REQUIREMENT, COMMENT, MESSAGE
    entity_id       UUID NOT NULL,
    file_name       VARCHAR(255) NOT NULL,
    file_url        VARCHAR(500) NOT NULL,
    file_size       BIGINT,
    mime_type       VARCHAR(100),
    uploaded_by     UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Notifications
-- =============================================

CREATE TABLE notifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    type            VARCHAR(30) NOT NULL,
    -- TASK_ASSIGNED, TASK_UPDATED, PROJECT_UPDATED, COMMENT_ADDED,
    -- MENTION, APPROVAL_REQUESTED, APPROVAL_COMPLETED, DEADLINE_APPROACHING,
    -- CHANGE_REQUEST, INVITATION
    title           VARCHAR(300) NOT NULL,
    message         TEXT,
    entity_type     VARCHAR(20),
    entity_id       UUID,
    is_read         BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Discussions
-- =============================================

CREATE TABLE discussions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    title           VARCHAR(300) NOT NULL,
    content         TEXT NOT NULL,
    created_by      UUID REFERENCES users(id),
    is_pinned       BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Subscriptions & Billing (Phase 2)
-- =============================================

CREATE TABLE subscriptions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    plan            VARCHAR(20) NOT NULL, -- FREE, STARTER, PRO, BUSINESS, ENTERPRISE
    billing_cycle   VARCHAR(10) DEFAULT 'MONTHLY', -- MONTHLY, YEARLY
    amount          DECIMAL(10,2),
    currency        VARCHAR(3) DEFAULT 'INR',
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    -- ACTIVE, CANCELLED, PAST_DUE, TRIALING
    payment_provider VARCHAR(20), -- RAZORPAY, STRIPE
    provider_subscription_id VARCHAR(255),
    current_period_start TIMESTAMP,
    current_period_end   TIMESTAMP,
    cancelled_at    TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Audit Log
-- =============================================

CREATE TABLE audit_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID,
    user_id         UUID,
    action          VARCHAR(50) NOT NULL, -- CREATE, UPDATE, DELETE, LOGIN, etc.
    entity_type     VARCHAR(30),
    entity_id       UUID,
    old_values      JSONB,
    new_values      JSONB,
    ip_address      VARCHAR(45),
    user_agent      TEXT,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Indexes
-- =============================================

CREATE INDEX idx_org_members_org ON organization_members(organization_id);
CREATE INDEX idx_org_members_user ON organization_members(user_id);
CREATE INDEX idx_projects_org ON projects(organization_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_project_members_project ON project_members(project_id);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_parent ON tasks(parent_task_id);
CREATE INDEX idx_comments_entity ON comments(entity_type, entity_id);
CREATE INDEX idx_attachments_entity ON attachments(entity_type, entity_id);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);
CREATE INDEX idx_clients_org ON clients(organization_id);
CREATE INDEX idx_requirements_project ON requirements(project_id);
CREATE INDEX idx_change_requests_project ON change_requests(project_id);
CREATE INDEX idx_approvals_entity ON approvals(entity_type, entity_id);
CREATE INDEX idx_audit_logs_org ON audit_logs(organization_id, created_at DESC);
CREATE INDEX idx_time_entries_task ON time_entries(task_id);
CREATE INDEX idx_time_entries_user ON time_entries(user_id, logged_date);
```

---

## 🔌 API Architecture

### API Conventions

| Convention | Standard |
|-----------|----------|
| Base URL | `/api/v1/` |
| Auth Header | `Authorization: Bearer <jwt_token>` |
| Content Type | `application/json` |
| Pagination | `?page=0&size=20&sort=createdAt,desc` |
| Filtering | `?status=ACTIVE&search=keyword` |
| Error Format | `{ "error": "code", "message": "...", "details": [] }` |
| Date Format | ISO 8601 (`2026-01-15T10:30:00Z`) |

### REST API Endpoints

```
Authentication
  POST   /api/v1/auth/register              Register new user
  POST   /api/v1/auth/login                 Login and get tokens
  POST   /api/v1/auth/refresh               Refresh access token
  POST   /api/v1/auth/forgot-password       Request password reset
  POST   /api/v1/auth/reset-password        Reset password with token
  POST   /api/v1/auth/verify-email          Verify email with OTP
  POST   /api/v1/auth/google                Google OAuth login
  POST   /api/v1/auth/logout                Invalidate tokens

Users
  GET    /api/v1/users/me                   Get current user profile
  PUT    /api/v1/users/me                   Update current user profile
  PUT    /api/v1/users/me/avatar            Upload avatar
  PUT    /api/v1/users/me/password          Change password
  GET    /api/v1/users/me/sessions          List active sessions
  DELETE /api/v1/users/me/sessions/:id      Revoke a session

Organizations
  POST   /api/v1/organizations                     Create organization
  GET    /api/v1/organizations                     List user's organizations
  GET    /api/v1/organizations/:orgId              Get organization details
  PUT    /api/v1/organizations/:orgId              Update organization
  DELETE /api/v1/organizations/:orgId              Delete organization
  POST   /api/v1/organizations/:orgId/invite       Invite member
  GET    /api/v1/organizations/:orgId/members      List members
  PUT    /api/v1/organizations/:orgId/members/:id  Update member role
  DELETE /api/v1/organizations/:orgId/members/:id  Remove member
  POST   /api/v1/organizations/:orgId/join         Join via invite code

Departments
  POST   /api/v1/organizations/:orgId/departments          Create department
  GET    /api/v1/organizations/:orgId/departments          List departments
  PUT    /api/v1/organizations/:orgId/departments/:id      Update department
  DELETE /api/v1/organizations/:orgId/departments/:id      Delete department

Teams
  POST   /api/v1/organizations/:orgId/teams                Create team
  GET    /api/v1/organizations/:orgId/teams                List teams
  GET    /api/v1/organizations/:orgId/teams/:id            Get team details
  PUT    /api/v1/organizations/:orgId/teams/:id            Update team
  DELETE /api/v1/organizations/:orgId/teams/:id            Delete team
  POST   /api/v1/organizations/:orgId/teams/:id/members    Add team member
  DELETE /api/v1/organizations/:orgId/teams/:id/members/:userId  Remove team member

Projects
  POST   /api/v1/organizations/:orgId/projects             Create project
  GET    /api/v1/organizations/:orgId/projects             List projects
  GET    /api/v1/organizations/:orgId/projects/:id         Get project details
  PUT    /api/v1/organizations/:orgId/projects/:id         Update project
  DELETE /api/v1/organizations/:orgId/projects/:id         Delete project
  POST   /api/v1/organizations/:orgId/projects/:id/members Add project member
  DELETE /api/v1/organizations/:orgId/projects/:id/members/:userId Remove member
  GET    /api/v1/organizations/:orgId/projects/:id/activity Get activity log

Milestones
  POST   /api/v1/projects/:projectId/milestones            Create milestone
  GET    /api/v1/projects/:projectId/milestones            List milestones
  PUT    /api/v1/projects/:projectId/milestones/:id        Update milestone
  DELETE /api/v1/projects/:projectId/milestones/:id        Delete milestone

Tasks
  POST   /api/v1/projects/:projectId/tasks                 Create task
  GET    /api/v1/projects/:projectId/tasks                 List tasks (Kanban data)
  GET    /api/v1/projects/:projectId/tasks/:id             Get task details
  PUT    /api/v1/projects/:projectId/tasks/:id             Update task
  DELETE /api/v1/projects/:projectId/tasks/:id             Delete task
  PUT    /api/v1/projects/:projectId/tasks/:id/status      Update task status
  PUT    /api/v1/projects/:projectId/tasks/:id/assign      Assign task
  GET    /api/v1/projects/:projectId/tasks/:id/subtasks    List subtasks
  POST   /api/v1/projects/:projectId/tasks/:id/time        Log time entry
  GET    /api/v1/projects/:projectId/tasks/:id/time        Get time entries

Clients
  POST   /api/v1/organizations/:orgId/clients              Create/invite client
  GET    /api/v1/organizations/:orgId/clients              List clients
  GET    /api/v1/organizations/:orgId/clients/:id          Get client details
  PUT    /api/v1/organizations/:orgId/clients/:id          Update client
  DELETE /api/v1/organizations/:orgId/clients/:id          Remove client

Requirements
  POST   /api/v1/projects/:projectId/requirements          Submit requirement
  GET    /api/v1/projects/:projectId/requirements          List requirements
  GET    /api/v1/projects/:projectId/requirements/:id      Get requirement details
  PUT    /api/v1/projects/:projectId/requirements/:id      Update requirement
  PUT    /api/v1/projects/:projectId/requirements/:id/review Review requirement

Change Requests
  POST   /api/v1/projects/:projectId/change-requests       Submit change request
  GET    /api/v1/projects/:projectId/change-requests       List change requests
  GET    /api/v1/projects/:projectId/change-requests/:id   Get change request details
  PUT    /api/v1/projects/:projectId/change-requests/:id   Update change request
  POST   /api/v1/projects/:projectId/change-requests/:id/analyze AI scope analysis

Approvals
  GET    /api/v1/organizations/:orgId/approvals            List pending approvals
  PUT    /api/v1/approvals/:id                             Approve/reject

Comments
  POST   /api/v1/:entityType/:entityId/comments            Add comment
  GET    /api/v1/:entityType/:entityId/comments            List comments
  PUT    /api/v1/comments/:id                              Edit comment
  DELETE /api/v1/comments/:id                              Delete comment

Attachments
  POST   /api/v1/:entityType/:entityId/attachments         Upload attachment
  GET    /api/v1/:entityType/:entityId/attachments         List attachments
  DELETE /api/v1/attachments/:id                           Delete attachment
  GET    /api/v1/attachments/:id/download                  Download file

Notifications
  GET    /api/v1/notifications                             List notifications
  PUT    /api/v1/notifications/:id/read                    Mark as read
  PUT    /api/v1/notifications/read-all                    Mark all as read
  GET    /api/v1/notifications/unread-count                Get unread count

Discussions
  POST   /api/v1/projects/:projectId/discussions           Create discussion
  GET    /api/v1/projects/:projectId/discussions           List discussions
  GET    /api/v1/projects/:projectId/discussions/:id       Get discussion with replies
  POST   /api/v1/discussions/:id/replies                   Reply to discussion

Analytics
  GET    /api/v1/organizations/:orgId/analytics/dashboard  Org dashboard stats
  GET    /api/v1/organizations/:orgId/analytics/projects   Project analytics
  GET    /api/v1/organizations/:orgId/analytics/team       Team performance
  GET    /api/v1/users/me/analytics                        Personal analytics

AI (Phase 2)
  POST   /api/v1/ai/analyze-requirements                   Analyze requirements
  POST   /api/v1/ai/generate-tasks                         Generate tasks from requirements
  POST   /api/v1/ai/analyze-scope                          Compare scope changes
  POST   /api/v1/ai/workload-analysis                      Analyze team workload
  POST   /api/v1/ai/generate-report                        Generate project report
  POST   /api/v1/ai/assistant                              AI chat assistant

Admin (Super Admin only)
  GET    /api/v1/admin/dashboard                           Platform analytics
  GET    /api/v1/admin/users                               List all users
  PUT    /api/v1/admin/users/:id/status                    Suspend/activate user
  GET    /api/v1/admin/organizations                       List all organizations
  GET    /api/v1/admin/subscriptions                       Subscription analytics
  GET    /api/v1/admin/revenue                             Revenue dashboard
```

### WebSocket Events

```
Connection: ws://api.florence-one.it/ws?token=<jwt>

Subscriptions:
  /topic/org/{orgId}/notifications        Org-wide notifications
  /topic/project/{projectId}/activity     Project activity feed
  /topic/project/{projectId}/tasks        Task updates (Kanban real-time)
  /user/{userId}/notifications            Personal notifications
  /user/{userId}/messages                 Direct messages

Events Published:
  TASK_CREATED, TASK_UPDATED, TASK_STATUS_CHANGED, TASK_ASSIGNED
  COMMENT_ADDED, MENTION_CREATED
  PROJECT_UPDATED, MILESTONE_COMPLETED
  APPROVAL_REQUESTED, APPROVAL_COMPLETED
  NOTIFICATION_NEW
  USER_ONLINE, USER_OFFLINE
```

---

## 🤖 AI Intelligence Layer

### Architecture

```
┌─────────────────────────────────────────┐
│          Spring Boot Backend            │
│         (Java - Main API)               │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │    AI Service Client (REST)     │    │
│  └──────────────┬──────────────────┘    │
└─────────────────┼───────────────────────┘
                  │ HTTP/REST
┌─────────────────┼───────────────────────┐
│  ┌──────────────▼──────────────────┐    │
│  │      FastAPI Gateway            │    │
│  └──────────────┬──────────────────┘    │
│                 │                        │
│  ┌──────────────┼──────────────────┐    │
│  │  Requirement  │  Task    │ Scope │    │
│  │  Analyzer     │  Gen     │ Comp  │    │
│  └──────────────┼──────────────────┘    │
│                 │                        │
│  ┌──────────────▼──────────────────┐    │
│  │   LLM API (GPT-4 / Gemini)     │    │
│  └─────────────────────────────────┘    │
│                                         │
│           Python AI Service             │
└─────────────────────────────────────────┘
```

### AI Credit System

| Plan | Monthly AI Credits |
|------|--------------------|
| Free | 50 |
| Starter | 500 |
| Pro | 2,000 |
| Business | 10,000 |
| Enterprise | Unlimited |

---

## 💰 Business Model & Pricing

### Revenue Stream 1: SaaS Subscriptions

| Plan | Monthly | Yearly | Features |
|------|---------|--------|----------|
| **Free** | ₹0 | ₹0 | 1 org, 3 members, 2 projects, 50 AI credits |
| **Starter** | ₹499 | ₹4,999 | 1 org, 10 members, 10 projects, 500 AI credits |
| **Pro** | ₹1,499 | ₹14,999 | 3 orgs, 50 members, unlimited projects, 2K AI credits |
| **Business** | ₹3,999 | ₹39,999 | 10 orgs, 200 members, unlimited projects, 10K AI credits, priority support |
| **Enterprise** | Custom | Custom | Unlimited everything, dedicated support, SLA, custom integrations |

### Revenue Stream 2: Marketplace Commissions *(Phase 3)*

| Fee Type | Rate |
|----------|------|
| Project Commission | 5–10% of project value |
| Premium Profiles | ₹999/month |
| Featured Listings | ₹499/listing |
| Promoted Opportunities | ₹299/listing |

---

## 🔒 Security & Compliance

### Security Requirements

| Area | Implementation |
|------|---------------|
| **Authentication** | JWT + Refresh tokens, OAuth2, optional 2FA |
| **Authorization** | Spring Security RBAC with method-level security |
| **Multi-tenancy** | Organization-scoped queries with tenant interceptor |
| **Data Isolation** | All queries filtered by org_id; row-level security |
| **Encryption** | TLS 1.3 in transit; AES-256 at rest for sensitive data |
| **Password Storage** | BCrypt with salt rounds ≥ 12 |
| **File Security** | Signed URLs with expiration; no direct S3 access |
| **Audit Trails** | Immutable audit log for all state changes |
| **Rate Limiting** | Redis-based rate limiter (100 req/min per user) |
| **Input Validation** | Server-side validation on all endpoints |
| **SQL Injection** | Parameterized queries via JPA/Hibernate |
| **XSS Prevention** | Content Security Policy + output encoding |
| **CORS** | Whitelist-based CORS configuration |
| **Session Management** | Redis-backed sessions with forced logout capability |
| **Backups** | Automated daily DB backups with 30-day retention |
| **Privacy** | GDPR-ready data export and deletion |

### Data Isolation Rules

```
⚠️  CRITICAL: Cross-organization data leakage = P0 security incident

Rules:
1. Every database query MUST include organization_id filter
2. API middleware validates org membership before processing
3. Clients NEVER see: employee details, internal discussions, financial data
4. Marketplace profiles are separate from organization data
5. File access requires both authentication AND authorization check
6. Audit logs track all cross-boundary access attempts
```

---

## 🎯 MVP Scope

### Version 1.0 — Business & Project Management

**Build ONLY these features first:**

- [x] Project setup and configuration
- [ ] Registration and login (email + Google)
- [ ] Email verification
- [ ] User profiles and avatar upload
- [ ] Role-based access control
- [ ] Create and manage organizations
- [ ] Invite employees via email
- [ ] Department and team management
- [ ] Create and manage projects
- [ ] Assign project managers and team members
- [ ] Create tasks and subtasks
- [ ] Kanban board (drag & drop)
- [ ] List and calendar views for tasks
- [ ] Task comments and @mentions
- [ ] File attachments (tasks, projects)
- [ ] Client invitation and portal
- [ ] Client requirement submission
- [ ] Change request submission
- [ ] Approval workflows
- [ ] Project discussions
- [ ] In-app notifications
- [ ] Email notifications (critical events)
- [ ] Dashboard with analytics
- [ ] Super admin panel
- [ ] Time tracking

### ❌ NOT in MVP — Build Later

| Feature | Target Phase |
|---------|-------------|
| Advanced AI agents | Phase 2 (Weeks 11–12) |
| Direct messaging | Phase 2 |
| Subscription billing | Phase 2 |
| Freelancer marketplace | Phase 3 (Month 7+) |
| Video conferencing | Phase 3 |
| Native mobile apps | Phase 4 |
| Complex enterprise automation | Phase 4 |

---

## 🗺️ Development Roadmap

### Phase 1: Research & Planning (Weeks 1–2)

| Task | Deliverable |
|------|------------|
| Customer interviews (20–30) | Interview notes and insights |
| Competitor analysis | Feature comparison matrix |
| PRD finalization | This document ✅ |
| UI/UX design (Figma) | Complete screen designs |
| Database ER diagram | Schema design ✅ |
| API specification | Endpoint documentation ✅ |
| Development environment setup | Docker Compose, CI/CD |

### Phase 2: Core Development (Weeks 3–7)

**Week 3–4: Foundation**
- Project scaffolding (Spring Boot + React)
- Authentication system (register, login, JWT, Google OAuth)
- User profile management
- Database migrations
- CI/CD pipeline

**Week 5: Organization**
- Organization CRUD
- Member invitation system
- Departments and teams
- RBAC implementation

**Week 6: Projects**
- Project CRUD
- Project member management
- Milestone management
- Project detail views

**Week 7: Tasks**
- Task CRUD with subtasks
- Kanban board (drag & drop)
- List and calendar views
- Task assignments and priorities
- Time tracking

### Phase 3: Collaboration (Weeks 8–10)

**Week 8: Client Portal**
- Client invitation and registration
- Client project dashboard
- Requirement submission
- Design/deliverable approvals

**Week 9: Communication**
- Project discussions
- Task comments with @mentions
- File attachments and sharing
- In-app notification center

**Week 10: Change Management**
- Change request workflows
- Approval system
- Activity history
- Email notifications

### Phase 4: AI Integration (Weeks 11–12)

- Python AI service setup (FastAPI)
- Requirement analysis engine
- Task generation from requirements
- Scope change analysis
- Project report generation
- AI credit system

### Phase 5: Polish & Launch (Months 4–6)

- Bug fixes and performance optimization
- Security audit and penetration testing
- Load testing
- Documentation
- Pilot testing with 5 companies
- Subscription and billing integration
- Production deployment
- Launch subscriptions

### Phase 6: Marketplace Expansion (Months 7–12)

- Freelancer profiles
- Opportunity listings
- Proposal system
- Hiring workflow
- Rating and reviews
- Contract management
- Payment integration (escrow)

---

## 📂 Project Structure

```
Florence One/
├── README.md                          # This file
├── docs/
│   ├── ui-reference/
│   │   └── dashboard-reference.jpg    # UI reference design
│   ├── prd/
│   │   └── product-requirements.md    # Detailed PRD
│   ├── api/
│   │   └── api-specification.md       # API docs
│   ├── database/
│   │   └── schema.sql                 # Database schema
│   └── architecture/
│       └── system-design.md           # Architecture docs
│
├── backend/                           # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/florenceone/
│   │   │   │   ├── FlorenceOneApplication.java
│   │   │   │   ├── config/
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   ├── WebSocketConfig.java
│   │   │   │   │   ├── CorsConfig.java
│   │   │   │   │   └── RedisConfig.java
│   │   │   │   ├── auth/
│   │   │   │   │   ├── controller/
│   │   │   │   │   ├── service/
│   │   │   │   │   ├── dto/
│   │   │   │   │   ├── entity/
│   │   │   │   │   └── repository/
│   │   │   │   ├── users/
│   │   │   │   ├── organizations/
│   │   │   │   ├── teams/
│   │   │   │   ├── projects/
│   │   │   │   ├── tasks/
│   │   │   │   ├── requirements/
│   │   │   │   ├── clients/
│   │   │   │   ├── approvals/
│   │   │   │   ├── changerequest/
│   │   │   │   ├── communication/
│   │   │   │   ├── notifications/
│   │   │   │   ├── analytics/
│   │   │   │   ├── billing/
│   │   │   │   ├── admin/
│   │   │   │   └── common/
│   │   │   │       ├── exception/
│   │   │   │       ├── security/
│   │   │   │       ├── audit/
│   │   │   │       └── util/
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       ├── application-dev.yml
│   │   │       ├── application-prod.yml
│   │   │       └── db/migration/       # Flyway migrations
│   │   └── test/
│   ├── build.gradle
│   └── Dockerfile
│
├── frontend/                          # React Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx
│   │   │   ├── routes.tsx
│   │   │   └── providers.tsx
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/                    # shadcn/ui components
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── MainLayout.tsx
│   │   │   │   └── PageContainer.tsx
│   │   │   └── shared/
│   │   │       ├── StatCard.tsx
│   │   │       ├── ProjectTable.tsx
│   │   │       ├── KanbanBoard.tsx
│   │   │       ├── ApprovalCard.tsx
│   │   │       └── NotificationBell.tsx
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── workspace/
│   │   │   ├── projects/
│   │   │   ├── tasks/
│   │   │   ├── clients/
│   │   │   ├── communication/
│   │   │   ├── ai/
│   │   │   ├── marketplace/
│   │   │   ├── finance/
│   │   │   ├── settings/
│   │   │   └── admin/
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── auth.ts
│   │   │   └── websocket.ts
│   │   ├── stores/
│   │   ├── types/
│   │   └── utils/
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
│
├── ai-service/                        # Python AI Service
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   │   ├── requirements.py
│   │   │   ├── tasks.py
│   │   │   ├── scope.py
│   │   │   ├── workload.py
│   │   │   └── reports.py
│   │   ├── services/
│   │   ├── models/
│   │   └── prompts/
│   ├── requirements.txt
│   └── Dockerfile
│
├── docker-compose.yml                 # Local development
├── docker-compose.prod.yml            # Production
├── .github/
│   └── workflows/
│       ├── ci.yml                     # Continuous Integration
│       ├── deploy-staging.yml         # Staging deployment
│       └── deploy-prod.yml            # Production deployment
├── .gitignore
└── LICENSE
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Java | 21+ |
| Node.js | 20+ |
| Python | 3.12+ |
| PostgreSQL | 16+ |
| Redis | 7+ |
| Docker | 24+ |
| Docker Compose | 2.20+ |

### Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-org/florence-one.git
cd florence-one

# 2. Start infrastructure services
docker-compose up -d postgres redis minio

# 3. Start the backend
cd backend
./gradlew bootRun

# 4. Start the frontend
cd frontend
npm install
npm run dev

# 5. Start the AI service (Phase 2)
cd ai-service
pip install -r requirements.txt
uvicorn app.main:app --reload

# Application URLs:
# Frontend:    http://localhost:5173
# Backend API: http://localhost:8080
# AI Service:  http://localhost:8000
# MinIO:       http://localhost:9001
```

### Docker Development

```bash
# Start everything with Docker Compose
docker-compose up --build

# Or start specific services
docker-compose up backend frontend
```

### Environment Variables

```env
# Backend
SPRING_PROFILES_ACTIVE=dev
DATABASE_URL=jdbc:postgresql://localhost:5432/florenceone
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
JWT_SECRET=your-jwt-secret-min-256-bits
JWT_EXPIRATION_MS=900000
REDIS_HOST=localhost
REDIS_PORT=6379
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
S3_BUCKET=florence-one
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
MAIL_HOST=smtp.gmail.com
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-app-password

# Frontend
VITE_API_URL=http://localhost:8080/api/v1
VITE_WS_URL=ws://localhost:8080/ws
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# AI Service
OPENAI_API_KEY=your-openai-key
GEMINI_API_KEY=your-gemini-key
BACKEND_API_URL=http://localhost:8080/api/v1
```

---

## 👥 Team Structure

### MVP Team (2–3 people)

| Role | Responsibility | Allocation |
|------|---------------|------------|
| **Founder / Product Lead** | Vision, research, strategy, PM | Full-time |
| **Full-Stack Developer** | React frontend + Spring Boot APIs | Full-time |
| **Backend / AI Developer** | Spring Boot core + Python AI service | Full-time |
| **UI/UX Designer** | Design system, screens, usability | Part-time |
| **Growth / Sales** | Customer discovery, onboarding | Part-time |

---

## 📈 Go-to-Market Strategy

### Target: Small software agencies (5–50 employees)

### Launch Milestones

| Milestone | Target | Timeline |
|-----------|--------|----------|
| Customer interviews | 20–30 | Week 1–2 |
| Figma prototype | Complete | Week 2 |
| MVP development | Complete | Week 10 |
| Pilot companies | 5 | Month 4 |
| Active users | 30–50 | Month 5 |
| Projects managed on platform | 20+ | Month 5 |
| Paying companies | 3–5 | Month 6 |
| Marketplace pilot | Launch | Month 7–12 |

### Success Metrics

| Metric | Measurement |
|--------|-------------|
| Coordination time saved | 30%+ reduction |
| Missed requirements | 50%+ reduction |
| Project delays | 25%+ reduction |
| Client communication quality | NPS ≥ 40 |
| Monthly Recurring Revenue | ₹50,000+ by Month 6 |

---

## 🌐 Long-term Ecosystem

Florence One is the first product in a wider portfolio under the **Florence** parent brand:

| Product | Category | Status |
|---------|----------|--------|
| **Florence Work** | Projects & Teams | 🔴 Building Now |
| Florence Meet | Video Meetings | 🔮 Future |
| Florence Mail | Business Email | 🔮 Future |
| Florence CRM | Customer Management | 🔮 Future |
| Florence Learn | Education & Training | 🔮 Future |
| Florence Pay | Financial Services | 🔮 Future |
| Florence Drive | Cloud Storage | 🔮 Future |
| Florence AI | AI Productivity Suite | 🔮 Future |

### Shared Platform Services

All products will share:
- **Unified Identity:** Single sign-on across all products
- **Shared Billing:** One subscription model
- **Common Org Management:** Same organization structure
- **Cross-product Integrations:** Data flows between products
- **Shared Notifications:** Unified notification center
- **Common Permissions:** Consistent RBAC across products

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software. All rights reserved.

© 2026 Florence One. All rights reserved.

---

<div align="center">

**Florence One** — *One Ecosystem. Multiple Possibilities.*

Built with ❤️ for businesses that want to work smarter.

[Website](https://florence-one.it) · [Documentation](docs/) · [Report Bug](issues/) · [Request Feature](issues/)

</div>
