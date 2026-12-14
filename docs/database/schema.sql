-- =============================================
-- Florence One - Complete Database Schema
-- Version: 1.0.0
-- Database: PostgreSQL 16+
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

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
    bio             TEXT,
    timezone        VARCHAR(50) DEFAULT 'UTC',
    email_verified  BOOLEAN DEFAULT FALSE,
    auth_provider   VARCHAR(20) DEFAULT 'LOCAL',
    provider_id     VARCHAR(255),
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    last_login_at   TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    token           VARCHAR(500) UNIQUE NOT NULL,
    device_info     VARCHAR(255),
    ip_address      VARCHAR(45),
    expires_at      TIMESTAMP NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE email_verifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    otp             VARCHAR(6) NOT NULL,
    expires_at      TIMESTAMP NOT NULL,
    verified        BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE password_resets (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    token           VARCHAR(255) UNIQUE NOT NULL,
    expires_at      TIMESTAMP NOT NULL,
    used            BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT NOW()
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
    size            VARCHAR(20),
    logo_url        VARCHAR(500),
    website         VARCHAR(255),
    country         VARCHAR(50),
    timezone        VARCHAR(50) DEFAULT 'UTC',
    owner_id        UUID REFERENCES users(id),
    plan            VARCHAR(20) DEFAULT 'FREE',
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    settings        JSONB DEFAULT '{}',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE organization_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    role            VARCHAR(20) NOT NULL DEFAULT 'MEMBER',
    department_id   UUID,
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    invited_email   VARCHAR(255),
    invited_at      TIMESTAMP,
    joined_at       TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    UNIQUE(organization_id, user_id)
);

CREATE TABLE organization_invitations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    email           VARCHAR(255) NOT NULL,
    role            VARCHAR(20) DEFAULT 'MEMBER',
    token           VARCHAR(255) UNIQUE NOT NULL,
    invited_by      UUID REFERENCES users(id),
    status          VARCHAR(20) DEFAULT 'PENDING',
    expires_at      TIMESTAMP NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW()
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
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

ALTER TABLE organization_members
    ADD CONSTRAINT fk_org_member_department
    FOREIGN KEY (department_id) REFERENCES departments(id);

CREATE TABLE teams (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    department_id   UUID REFERENCES departments(id),
    name            VARCHAR(100) NOT NULL,
    description     TEXT,
    lead_id         UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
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
-- Clients
-- =============================================

CREATE TABLE clients (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id),
    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(255) NOT NULL,
    company_name    VARCHAR(100),
    phone           VARCHAR(20),
    avatar_url      VARCHAR(500),
    notes           TEXT,
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    invited_at      TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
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
    priority        VARCHAR(10) DEFAULT 'MEDIUM',
    budget          DECIMAL(15,2),
    currency        VARCHAR(3) DEFAULT 'INR',
    start_date      DATE,
    end_date        DATE,
    actual_end_date DATE,
    manager_id      UUID REFERENCES users(id),
    client_id       UUID REFERENCES clients(id),
    progress        INTEGER DEFAULT 0,
    project_code    VARCHAR(20),
    created_by      UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE project_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    role            VARCHAR(20) NOT NULL DEFAULT 'DEVELOPER',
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
    status          VARCHAR(20) DEFAULT 'PENDING',
    completed_at    TIMESTAMP,
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Tasks
-- =============================================

CREATE TABLE tasks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    milestone_id    UUID REFERENCES milestones(id),
    parent_task_id  UUID REFERENCES tasks(id),
    title           VARCHAR(300) NOT NULL,
    description     TEXT,
    type            VARCHAR(20) DEFAULT 'FEATURE',
    status          VARCHAR(20) DEFAULT 'BACKLOG',
    priority        VARCHAR(10) DEFAULT 'MEDIUM',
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
    color           VARCHAR(7) NOT NULL,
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
    type            VARCHAR(20) DEFAULT 'BLOCKS',
    created_at      TIMESTAMP DEFAULT NOW(),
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
-- Requirements
-- =============================================

CREATE TABLE requirements (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID REFERENCES projects(id) ON DELETE CASCADE,
    client_id       UUID REFERENCES clients(id),
    title           VARCHAR(300) NOT NULL,
    description     TEXT NOT NULL,
    status          VARCHAR(20) DEFAULT 'SUBMITTED',
    priority        VARCHAR(10) DEFAULT 'MEDIUM',
    submitted_by    UUID REFERENCES users(id),
    reviewed_by     UUID REFERENCES users(id),
    reviewed_at     TIMESTAMP,
    review_notes    TEXT,
    ai_analysis     JSONB,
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
    impact_summary  TEXT,
    cost_impact     DECIMAL(15,2),
    timeline_impact INTEGER,
    affected_tasks  JSONB,
    ai_analysis     JSONB,
    reviewed_by     UUID REFERENCES users(id),
    reviewed_at     TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Approvals
-- =============================================

CREATE TABLE approvals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    entity_type     VARCHAR(30) NOT NULL,
    entity_id       UUID NOT NULL,
    title           VARCHAR(300) NOT NULL,
    description     TEXT,
    status          VARCHAR(20) DEFAULT 'PENDING',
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
    entity_type     VARCHAR(20) NOT NULL,
    entity_id       UUID NOT NULL,
    user_id         UUID REFERENCES users(id),
    content         TEXT NOT NULL,
    parent_id       UUID REFERENCES comments(id),
    is_edited       BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Attachments
-- =============================================

CREATE TABLE attachments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type     VARCHAR(20) NOT NULL,
    entity_id       UUID NOT NULL,
    file_name       VARCHAR(255) NOT NULL,
    file_url        VARCHAR(500) NOT NULL,
    file_size       BIGINT,
    mime_type       VARCHAR(100),
    uploaded_by     UUID REFERENCES users(id),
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
    reply_count     INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE discussion_replies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    discussion_id   UUID REFERENCES discussions(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id),
    content         TEXT NOT NULL,
    parent_id       UUID REFERENCES discussion_replies(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Notifications
-- =============================================

CREATE TABLE notifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
    type            VARCHAR(30) NOT NULL,
    title           VARCHAR(300) NOT NULL,
    message         TEXT,
    entity_type     VARCHAR(20),
    entity_id       UUID,
    is_read         BOOLEAN DEFAULT FALSE,
    read_at         TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Subscriptions & Billing
-- =============================================

CREATE TABLE subscriptions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    plan            VARCHAR(20) NOT NULL DEFAULT 'FREE',
    billing_cycle   VARCHAR(10) DEFAULT 'MONTHLY',
    amount          DECIMAL(10,2),
    currency        VARCHAR(3) DEFAULT 'INR',
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    payment_provider VARCHAR(20),
    provider_subscription_id VARCHAR(255),
    current_period_start TIMESTAMP,
    current_period_end   TIMESTAMP,
    cancelled_at    TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE invoices (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    subscription_id UUID REFERENCES subscriptions(id),
    invoice_number  VARCHAR(50) UNIQUE NOT NULL,
    amount          DECIMAL(10,2) NOT NULL,
    currency        VARCHAR(3) DEFAULT 'INR',
    status          VARCHAR(20) DEFAULT 'PENDING',
    due_date        DATE,
    paid_at         TIMESTAMP,
    pdf_url         VARCHAR(500),
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE payments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id      UUID REFERENCES invoices(id),
    organization_id UUID REFERENCES organizations(id),
    amount          DECIMAL(10,2) NOT NULL,
    currency        VARCHAR(3) DEFAULT 'INR',
    payment_method  VARCHAR(30),
    provider        VARCHAR(20),
    provider_payment_id VARCHAR(255),
    status          VARCHAR(20) DEFAULT 'PENDING',
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- AI Credits
-- =============================================

CREATE TABLE ai_credit_usage (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id),
    feature         VARCHAR(50) NOT NULL,
    credits_used    INTEGER NOT NULL,
    metadata        JSONB,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Activity / Audit Log
-- =============================================

CREATE TABLE activity_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID,
    project_id      UUID,
    user_id         UUID,
    action          VARCHAR(50) NOT NULL,
    entity_type     VARCHAR(30),
    entity_id       UUID,
    description     TEXT,
    metadata        JSONB,
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE audit_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID,
    user_id         UUID,
    action          VARCHAR(50) NOT NULL,
    entity_type     VARCHAR(30),
    entity_id       UUID,
    old_values      JSONB,
    new_values      JSONB,
    ip_address      VARCHAR(45),
    user_agent      TEXT,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Marketplace Tables (Phase 3)
-- =============================================

CREATE TABLE freelancer_profiles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID UNIQUE REFERENCES users(id),
    title           VARCHAR(200),
    bio             TEXT,
    hourly_rate     DECIMAL(10,2),
    currency        VARCHAR(3) DEFAULT 'INR',
    availability    VARCHAR(20) DEFAULT 'AVAILABLE',
    location        VARCHAR(100),
    portfolio_url   VARCHAR(500),
    years_experience INTEGER,
    rating          DECIMAL(3,2) DEFAULT 0,
    total_reviews   INTEGER DEFAULT 0,
    total_earnings  DECIMAL(15,2) DEFAULT 0,
    is_verified     BOOLEAN DEFAULT FALSE,
    is_featured     BOOLEAN DEFAULT FALSE,
    status          VARCHAR(20) DEFAULT 'ACTIVE',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE skills (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(50) UNIQUE NOT NULL,
    category        VARCHAR(50),
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE freelancer_skills (
    freelancer_id   UUID REFERENCES freelancer_profiles(id) ON DELETE CASCADE,
    skill_id        UUID REFERENCES skills(id) ON DELETE CASCADE,
    proficiency     VARCHAR(20) DEFAULT 'INTERMEDIATE',
    PRIMARY KEY(freelancer_id, skill_id)
);

CREATE TABLE portfolios (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    freelancer_id   UUID REFERENCES freelancer_profiles(id) ON DELETE CASCADE,
    title           VARCHAR(200) NOT NULL,
    description     TEXT,
    image_urls      JSONB,
    project_url     VARCHAR(500),
    technologies    JSONB,
    created_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE opportunities (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    title           VARCHAR(200) NOT NULL,
    description     TEXT NOT NULL,
    budget_min      DECIMAL(15,2),
    budget_max      DECIMAL(15,2),
    currency        VARCHAR(3) DEFAULT 'INR',
    duration        VARCHAR(50),
    required_skills JSONB,
    status          VARCHAR(20) DEFAULT 'OPEN',
    proposals_count INTEGER DEFAULT 0,
    created_by      UUID REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE proposals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id  UUID REFERENCES opportunities(id) ON DELETE CASCADE,
    freelancer_id   UUID REFERENCES freelancer_profiles(id),
    cover_letter    TEXT NOT NULL,
    proposed_rate   DECIMAL(10,2),
    estimated_duration VARCHAR(50),
    status          VARCHAR(20) DEFAULT 'SUBMITTED',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE contracts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id  UUID REFERENCES opportunities(id),
    organization_id UUID REFERENCES organizations(id),
    freelancer_id   UUID REFERENCES freelancer_profiles(id),
    title           VARCHAR(200) NOT NULL,
    terms           TEXT,
    amount          DECIMAL(15,2) NOT NULL,
    currency        VARCHAR(3) DEFAULT 'INR',
    start_date      DATE,
    end_date        DATE,
    status          VARCHAR(20) DEFAULT 'DRAFT',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE TABLE reviews (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contract_id     UUID REFERENCES contracts(id),
    reviewer_id     UUID REFERENCES users(id),
    reviewee_id     UUID REFERENCES users(id),
    rating          INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment         TEXT,
    type            VARCHAR(20) NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================
-- Indexes
-- =============================================

-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens(token);

-- Organizations
CREATE INDEX idx_org_slug ON organizations(slug);
CREATE INDEX idx_org_owner ON organizations(owner_id);
CREATE INDEX idx_org_members_org ON organization_members(organization_id);
CREATE INDEX idx_org_members_user ON organization_members(user_id);
CREATE INDEX idx_org_invitations_email ON organization_invitations(email);
CREATE INDEX idx_org_invitations_token ON organization_invitations(token);

-- Projects
CREATE INDEX idx_projects_org ON projects(organization_id);
CREATE INDEX idx_projects_status ON projects(organization_id, status);
CREATE INDEX idx_projects_manager ON projects(manager_id);
CREATE INDEX idx_projects_client ON projects(client_id);
CREATE INDEX idx_projects_code ON projects(project_code);
CREATE INDEX idx_project_members_project ON project_members(project_id);
CREATE INDEX idx_project_members_user ON project_members(user_id);

-- Tasks
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(project_id, status);
CREATE INDEX idx_tasks_parent ON tasks(parent_task_id);
CREATE INDEX idx_tasks_milestone ON tasks(milestone_id);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- Time Tracking
CREATE INDEX idx_time_entries_task ON time_entries(task_id);
CREATE INDEX idx_time_entries_user_date ON time_entries(user_id, logged_date);

-- Comments & Attachments
CREATE INDEX idx_comments_entity ON comments(entity_type, entity_id);
CREATE INDEX idx_comments_user ON comments(user_id);
CREATE INDEX idx_attachments_entity ON attachments(entity_type, entity_id);

-- Notifications
CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);

-- Clients
CREATE INDEX idx_clients_org ON clients(organization_id);
CREATE INDEX idx_clients_user ON clients(user_id);

-- Requirements & Changes
CREATE INDEX idx_requirements_project ON requirements(project_id);
CREATE INDEX idx_requirements_status ON requirements(project_id, status);
CREATE INDEX idx_change_requests_project ON change_requests(project_id);
CREATE INDEX idx_change_requests_status ON change_requests(project_id, status);

-- Approvals
CREATE INDEX idx_approvals_entity ON approvals(entity_type, entity_id);
CREATE INDEX idx_approvals_org_status ON approvals(organization_id, status);

-- Discussions
CREATE INDEX idx_discussions_project ON discussions(project_id);

-- Activity & Audit
CREATE INDEX idx_activity_logs_org ON activity_logs(organization_id, created_at DESC);
CREATE INDEX idx_activity_logs_project ON activity_logs(project_id, created_at DESC);
CREATE INDEX idx_audit_logs_org ON audit_logs(organization_id, created_at DESC);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);

-- Subscriptions & Billing
CREATE INDEX idx_subscriptions_org ON subscriptions(organization_id);
CREATE INDEX idx_invoices_org ON invoices(organization_id);

-- Marketplace
CREATE INDEX idx_freelancer_user ON freelancer_profiles(user_id);
CREATE INDEX idx_freelancer_rating ON freelancer_profiles(rating DESC);
CREATE INDEX idx_opportunities_org ON opportunities(organization_id);
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_proposals_opportunity ON proposals(opportunity_id);
CREATE INDEX idx_proposals_freelancer ON proposals(freelancer_id);
CREATE INDEX idx_contracts_freelancer ON contracts(freelancer_id);
CREATE INDEX idx_reviews_contract ON reviews(contract_id);
