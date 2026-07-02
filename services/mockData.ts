import { User, Project, Ticket, Task, Document, Notification, ProjectActivity } from '@/types';

// Mock Employees/Staff members
export const MOCK_STAFF: User[] = [
    {
        id: 'usr-admin',
        name: 'Marcus Vance',
        email: 'admin@nexora.com',
        role: 'admin',
        title: 'Managing Director',
        avatar: 'MV',
        phone: '+1 (555) 019-2831',
        joinedDate: '2026-01-10',
        status: 'active'
    },
    {
        id: 'usr-pm',
        name: 'Sarah Jenkins',
        email: 'pm@nexora.com',
        role: 'pm',
        title: 'Senior Project Manager',
        avatar: 'SJ',
        phone: '+1 (555) 014-4920',
        joinedDate: '2026-02-15',
        status: 'active'
    },
    {
        id: 'usr-dev',
        name: 'Alex Rivera',
        email: 'dev@nexora.com',
        role: 'developer',
        title: 'Lead Frontend Engineer',
        avatar: 'AR',
        phone: '+1 (555) 017-8839',
        joinedDate: '2026-03-01',
        status: 'active'
    },
    {
        id: 'usr-dev2',
        name: 'Elena Rostova',
        email: 'elena.dev@nexora.com',
        role: 'developer',
        title: 'Senior Backend Engineer',
        avatar: 'ER',
        phone: '+1 (555) 012-9988',
        joinedDate: '2026-04-12',
        status: 'active'
    }
];

// Mock Client Users (Companies)
export const MOCK_CLIENT_COMPANIES = [
    { id: 'cli-acme', name: 'Acme Corporation', contact: 'Alex Mercer', email: 'client@nexora.com', projectCount: 2, status: 'active' },
    { id: 'cli-globex', name: 'Globex Industries', contact: 'Homer Simpson', email: 'homer@globex.com', projectCount: 1, status: 'active' },
    { id: 'cli-ocp', name: 'Omni Consumer Products', contact: 'Dick Jones', email: 'jones@ocp.com', projectCount: 1, status: 'inactive' }
];

// Initial Projects Dataset
export const INITIAL_PROJECTS: Project[] = [
    {
        id: 'PRJ-001',
        name: 'Acme Core Web App',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'High-performance Next-Gen web portal featuring decentralized asset tracking and analytics.',
        status: 'active',
        budget: '$120,000',
        startDate: '2026-04-01',
        endDate: '2026-08-30',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev', 'usr-dev2'],
        milestones: [
            { id: 'm1', name: 'Discovery & Product Architecture', dueDate: '2026-04-20', status: 'completed', approvedByClient: true, approvedAt: '2026-04-18' },
            { id: 'm2', name: 'UI/UX Interactive Prototypes', dueDate: '2026-05-30', status: 'completed', approvedByClient: true, approvedAt: '2026-05-28' },
            { id: 'm3', name: 'Frontend Shell & Core Architecture', dueDate: '2026-07-15', status: 'in_progress', approvedByClient: false },
            { id: 'm4', name: 'Backend Integration & System Launch', dueDate: '2026-08-30', status: 'pending', approvedByClient: false }
        ],
        deliverables: [
            { id: 'd1', name: 'Figma UX Design Spec', fileType: 'Design Link', fileSize: '--', uploadedAt: '2026-05-25', status: 'approved', version: 'v2.1', uploadedBy: 'Alex Rivera' },
            { id: 'd2', name: 'Software Architecture Blueprint.pdf', fileType: 'PDF Document', fileSize: '4.2 MB', uploadedAt: '2026-06-05', status: 'approved', version: 'v1.0', uploadedBy: 'Sarah Jenkins' },
            { id: 'd3', name: 'Alpha Prototype Build (Staging)', fileType: 'URL Link', fileSize: '--', uploadedAt: '2026-06-24', status: 'pending', version: 'v0.9-alpha', uploadedBy: 'Elena Rostova' },
            { id: 'd4', name: 'Product Scope Document.pdf', fileType: 'PDF Document', fileSize: '1.8 MB', uploadedAt: '2026-04-05', status: 'approved', version: 'v1.0', uploadedBy: 'Sarah Jenkins' },
            { id: 'd5', name: 'Database Schema Design Diagram', fileType: 'Design Link', fileSize: '--', uploadedAt: '2026-04-12', status: 'approved', version: 'v1.1', uploadedBy: 'Elena Rostova' },
            { id: 'd6', name: 'Staging Environment Setup Guide.md', fileType: 'Markdown Document', fileSize: '12 KB', uploadedAt: '2026-04-18', status: 'approved', version: 'v1.0', uploadedBy: 'Alex Rivera' },
            { id: 'd7', name: 'Security Audit Checklist.pdf', fileType: 'PDF Document', fileSize: '2.5 MB', uploadedAt: '2026-04-25', status: 'approved', version: 'v1.0', uploadedBy: 'Sarah Jenkins' },
            { id: 'd8', name: 'Initial API Route Specs.json', fileType: 'JSON File', fileSize: '45 KB', uploadedAt: '2026-05-02', status: 'approved', version: 'v1.0', uploadedBy: 'Elena Rostova' },
            { id: 'd9', name: 'User Authentication Flowchart.png', fileType: 'PNG Image', fileSize: '1.1 MB', uploadedAt: '2026-05-10', status: 'approved', version: 'v1.0', uploadedBy: 'Alex Rivera' },
            { id: 'd10', name: 'Frontend Component Library Docs', fileType: 'Web Link', fileSize: '--', uploadedAt: '2026-05-18', status: 'approved', version: 'v2.0', uploadedBy: 'Alex Rivera' },
            { id: 'd11', name: 'Stripe Payment Flow Mockups', fileType: 'Design Link', fileSize: '--', uploadedAt: '2026-06-10', status: 'approved', version: 'v1.0', uploadedBy: 'Alex Rivera' },
            { id: 'd12', name: 'Beta Build Feedback Questionnaire', fileType: 'Form Link', fileSize: '--', uploadedAt: '2026-06-20', status: 'pending', version: 'v1.0', uploadedBy: 'Sarah Jenkins' }
        ],
        lastUpdated: '2026-06-25'
    },
    {
        id: 'PRJ-002',
        name: 'Acme Mobile Companion App',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Cross-platform iOS and Android application mirroring the core dashboard features with push updates.',
        status: 'active',
        budget: '$85,000',
        startDate: '2026-05-10',
        endDate: '2026-09-15',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev'],
        milestones: [
            { id: 'mm1', name: 'Mobile App Wireframes', dueDate: '2026-05-30', status: 'completed', approvedByClient: true, approvedAt: '2026-05-29' },
            { id: 'mm2', name: 'UI Shell Implementation', dueDate: '2026-07-01', status: 'in_progress', approvedByClient: false }
        ],
        deliverables: [
            { id: 'md1', name: 'App Store Submission Mockups', fileType: 'Design Link', fileSize: '--', uploadedAt: '2026-06-26', status: 'pending', version: 'v0.5', uploadedBy: 'Alex Rivera' }
        ],
        lastUpdated: '2026-06-27'
    },
    {
        id: 'PRJ-003',
        name: 'Acme Analytics Integration',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Custom tracking instrumentation and third-party dashboard pipeline setup.',
        status: 'active',
        budget: '$45,000',
        startDate: '2026-03-15',
        endDate: '2026-07-10',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev2'],
        milestones: [
            { id: 'am1', name: 'Data Pipeline Design', dueDate: '2026-04-10', status: 'completed', approvedByClient: true, approvedAt: '2026-04-09' },
            { id: 'am2', name: 'Visual Reporting Integration', dueDate: '2026-06-20', status: 'completed', approvedByClient: true, approvedAt: '2026-06-21' }
        ],
        deliverables: [
            { id: 'ad1', name: 'Analytics API SDK Spec', fileType: 'PDF Document', fileSize: '1.2 MB', uploadedAt: '2026-06-28', status: 'approved', version: 'v1.0', uploadedBy: 'Elena Rostova' }
        ],
        lastUpdated: '2026-06-28'
    },
    {
        id: 'PRJ-004',
        name: 'Acme Automated Billing System',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Internal accounting service integrating Stripe billing API with automatic ledger entry.',
        status: 'completed',
        budget: '$65,000',
        startDate: '2026-01-15',
        endDate: '2026-04-15',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev2'],
        milestones: [
            { id: 'bm1', name: 'Ledger Audit Sign-off', dueDate: '2026-02-10', status: 'completed', approvedByClient: true },
            { id: 'bm2', name: 'Stripe Sandbox Tests', dueDate: '2026-03-20', status: 'completed', approvedByClient: true }
        ],
        deliverables: [
            { id: 'bd1', name: 'Stripe Webhook Handler Config', fileType: 'Config JSON', fileSize: '15 KB', uploadedAt: '2026-04-10', status: 'approved', version: 'v1.0', uploadedBy: 'Elena Rostova' }
        ],
        lastUpdated: '2026-06-24'
    },
    {
        id: 'PRJ-005',
        name: 'Acme IAM & Security Audit',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Comprehensive threat modeling, vulnerability scanning, and IAM privilege alignment.',
        status: 'delayed',
        budget: '$50,000',
        startDate: '2026-06-01',
        endDate: '2026-09-30',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev'],
        milestones: [
            { id: 'sm1', name: 'Threat Model Blueprint', dueDate: '2026-06-20', status: 'completed', approvedByClient: true }
        ],
        deliverables: [],
        lastUpdated: '2026-06-20'
    },
    {
        id: 'PRJ-006',
        name: 'Acme Marketing Landing Page',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'SEO-optimized marketing page with clean animations and lead collection forms.',
        status: 'completed',
        budget: '$25,000',
        startDate: '2026-05-01',
        endDate: '2026-06-01',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev'],
        milestones: [
            { id: 'mk1', name: 'Visual Concepts Approval', dueDate: '2026-05-15', status: 'completed', approvedByClient: true }
        ],
        deliverables: [],
        lastUpdated: '2026-06-15'
    },
    {
        id: 'PRJ-007',
        name: 'Acme Data Warehouse Migration',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Migrating legacy client database records to centralized AWS Snowflake instances.',
        status: 'completed',
        budget: '$90,000',
        startDate: '2026-03-01',
        endDate: '2026-07-01',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev2'],
        milestones: [
            { id: 'dw1', name: 'AWS Infrastructure Sign-off', dueDate: '2026-04-01', status: 'completed', approvedByClient: true }
        ],
        deliverables: [],
        lastUpdated: '2026-06-10'
    },
    {
        id: 'PRJ-008',
        name: 'Acme Support Chatbot AI',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Llama-based internal chatbot to resolve common hardware support queries.',
        status: 'active',
        budget: '$70,000',
        startDate: '2026-05-20',
        endDate: '2026-10-10',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev'],
        milestones: [
            { id: 'cb1', name: 'Dataset Collection', dueDate: '2026-06-15', status: 'completed', approvedByClient: true }
        ],
        deliverables: [],
        lastUpdated: '2026-06-05'
    },
    {
        id: 'PRJ-009',
        name: 'Acme Executive Reporting PDF Generator',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Serverless report generator to format dashboard summaries into print-ready PDFs.',
        status: 'active',
        budget: '$30,000',
        startDate: '2026-05-01',
        endDate: '2026-08-01',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev2'],
        milestones: [
            { id: 'rp1', name: 'PDF Templates Approval', dueDate: '2026-06-01', status: 'completed', approvedByClient: true }
        ],
        deliverables: [],
        lastUpdated: '2026-06-01'
    },
    {
        id: 'PRJ-010',
        name: 'Acme Push Notification Service',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Microservice dispatcher for cross-platform app alerts.',
        status: 'completed',
        budget: '$35,000',
        startDate: '2026-04-10',
        endDate: '2026-05-20',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev'],
        milestones: [],
        deliverables: [],
        lastUpdated: '2026-05-25'
    },
    {
        id: 'PRJ-011',
        name: 'Acme Elasticsearch Integration',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        description: 'Integrating cluster search on existing legacy data storage APIs.',
        status: 'active',
        budget: '$40,000',
        startDate: '2026-05-05',
        endDate: '2026-09-01',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev'],
        milestones: [],
        deliverables: [],
        lastUpdated: '2026-05-20'
    },
    {
        id: 'PRJ-012',
        name: 'Globex Cloud Analytics',
        clientId: 'cli-globex',
        clientName: 'Globex Industries',
        description: 'Serverless big data pipeline and visual reporting dashboard for heavy industry telemetry.',
        status: 'completed',
        budget: '$180,000',
        startDate: '2026-02-15',
        endDate: '2026-06-30',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev2'],
        milestones: [
            { id: 'gm1', name: 'Requirements Sign-off', dueDate: '2026-03-01', status: 'completed', approvedByClient: true, approvedAt: '2026-02-28' },
            { id: 'gm2', name: 'Infrastructure Architecture', dueDate: '2026-04-15', status: 'completed', approvedByClient: true, approvedAt: '2026-04-14' },
            { id: 'gm3', name: 'Dashboard Widget Library', dueDate: '2026-05-20', status: 'completed', approvedByClient: true, approvedAt: '2026-05-18' },
            { id: 'gm4', name: 'Final Production Release Candidate', dueDate: '2026-06-20', status: 'completed', approvedByClient: false }
        ],
        deliverables: [
            { id: 'gd1', name: 'API Reference Specifications.pdf', fileType: 'PDF Document', fileSize: '2.8 MB', uploadedAt: '2026-05-10', status: 'approved', version: 'v1.3', uploadedBy: 'Elena Rostova' },
            { id: 'gd2', name: 'Release Candidate Source Bundle.zip', fileType: 'ZIP Archive', fileSize: '48.5 MB', uploadedAt: '2026-06-19', status: 'pending', version: 'v2.0-rc1', uploadedBy: 'Alex Rivera' }
        ],
        lastUpdated: '2026-06-19'
    },
    {
        id: 'PRJ-013',
        name: 'OCP Secure Access Gate',
        clientId: 'cli-ocp',
        clientName: 'Omni Consumer Products',
        description: 'Biometric authorization gateway and auditing portal for high-security environments.',
        status: 'delayed',
        budget: '$250,000',
        startDate: '2026-05-01',
        endDate: '2026-11-15',
        pmId: 'usr-pm',
        pmName: 'Sarah Jenkins',
        developerIds: ['usr-dev', 'usr-dev2'],
        milestones: [
            { id: 'om1', name: 'Discovery & Cryptographic Spec', dueDate: '2026-05-25', status: 'completed', approvedByClient: true, approvedAt: '2026-05-24' },
            { id: 'om2', name: 'UX Schematics', dueDate: '2026-07-05', status: 'in_progress', approvedByClient: false },
            { id: 'om3', name: 'Core Hardware Simulator Integration', dueDate: '2026-09-10', status: 'pending', approvedByClient: false }
        ],
        deliverables: [
            { id: 'od1', name: 'Biometric Encryption Spec.pdf', fileType: 'PDF Document', fileSize: '8.5 MB', uploadedAt: '2026-05-22', status: 'approved', version: 'v1.0', uploadedBy: 'Elena Rostova' }
        ],
        lastUpdated: '2026-05-22'
    }
];

// Initial Tickets Dataset
export const INITIAL_TICKETS: Ticket[] = [
    {
        id: 'tkt-101',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        projectId: 'PRJ-001',
        projectName: 'Acme Core Web App',
        title: 'Token Refresh Failure in Staging Environment',
        description: 'Session tokens expire after exactly 10 minutes instead of the configured 1 hour, causing frequent logout prompts during testing.',
        category: 'bug',
        priority: 'high',
        status: 'open',
        createdAt: '2026-06-25T10:30:00Z',
        updatedAt: '2026-06-26T14:20:00Z',
        messages: [
            { id: 'msg-1', senderId: 'usr-client', senderName: 'Alex Mercer', senderRole: 'client', content: 'Our testers are getting logged out every 10 minutes. This is delaying our staging review.', timestamp: '2026-06-25T10:30:00Z' },
            { id: 'msg-2', senderId: 'usr-pm', senderName: 'Sarah Jenkins', senderRole: 'staff', content: 'I have logged this ticket and assigned it to Alex Rivera. We will verify the token expiration timings today.', timestamp: '2026-06-26T09:15:00Z' },
            { id: 'msg-3', senderId: 'usr-dev', senderName: 'Alex Rivera', senderRole: 'staff', content: 'Checking the environment variables, it looks like JWT_ACCESS_EXPIRY is set to 600 instead of 3600. Deploying a fix shortly.', timestamp: '2026-06-26T14:20:00Z' }
        ]
    },
    {
        id: 'tkt-102',
        clientId: 'cli-acme',
        clientName: 'Acme Corporation',
        projectId: 'PRJ-001',
        projectName: 'Acme Core Web App',
        title: 'Request to support SVG exports in Analytics panel',
        description: 'We would like to export charts directly as SVG images in addition to PNG. Our design team needs vector charts for corporate reports.',
        category: 'feature',
        priority: 'medium',
        status: 'in_progress',
        createdAt: '2026-06-24T08:45:00Z',
        updatedAt: '2026-06-25T11:00:00Z',
        messages: [
            { id: 'msg-4', senderId: 'usr-client', senderName: 'Alex Mercer', senderRole: 'client', content: 'SVG exports are highly requested by our brand team. Can we add this capability to the charts?', timestamp: '2026-06-24T08:45:00Z' },
            { id: 'msg-5', senderId: 'usr-dev', senderName: 'Alex Rivera', senderRole: 'staff', content: 'Recharts supports rendering to SVG container nodes. I am building a custom export utility to capture the SVG DOM tree and download it.', timestamp: '2026-06-25T11:00:00Z' }
        ]
    },
    {
        id: 'tkt-103',
        clientId: 'cli-globex',
        clientName: 'Globex Industries',
        projectId: 'PRJ-012',
        projectName: 'Globex BI Platform',
        title: 'DNS Setup clarification for custom domain',
        description: 'Need assistance pointing analytics.globex.com to the staging pipeline load balancer.',
        category: 'support',
        priority: 'low',
        status: 'resolved',
        createdAt: '2026-06-20T16:00:00Z',
        updatedAt: '2026-06-22T10:00:00Z',
        messages: [
            { id: 'msg-6', senderId: 'usr-client', senderName: 'Homer Simpson', senderRole: 'client', content: 'Which CNAME record should we configure for the subdomain analytics?', timestamp: '2026-06-20T16:00:00Z' },
            { id: 'msg-7', senderId: 'usr-dev2', senderName: 'Elena Rostova', senderRole: 'staff', content: 'Please point your CNAME record for analytics.globex.com to nexora-lb-globex-492931.aws.nexora.com. Ensure TTL is set to 300.', timestamp: '2026-06-21T09:30:00Z' },
            { id: 'msg-8', senderId: 'usr-client', senderName: 'Homer Simpson', senderRole: 'client', content: 'Done, resolving domain successfully. Thanks!', timestamp: '2026-06-22T10:00:00Z' }
        ]
    }
];

// Initial Tasks Dataset for Kanban Board
export const INITIAL_TASKS: Task[] = [
    {
        id: 'tsk-201',
        projectId: 'PRJ-001',
        projectName: 'Acme Core Web App',
        title: 'Verify JWT expiration configuration',
        description: 'Check environment config keys and update JWT_ACCESS_EXPIRY to 3600 seconds on the staging node.',
        status: 'in_progress',
        priority: 'high',
        assigneeId: 'usr-dev',
        assigneeName: 'Alex Rivera',
        dueDate: '2026-06-28',
        createdAt: '2026-06-26'
    },
    {
        id: 'tsk-202',
        projectId: 'PRJ-001',
        projectName: 'Acme Core Web App',
        title: 'Implement SVG chart exporter',
        description: 'Write utility module to grab svg elements from DOM and trigger a vector download.',
        status: 'todo',
        priority: 'medium',
        assigneeId: 'usr-dev',
        assigneeName: 'Alex Rivera',
        dueDate: '2026-07-02',
        createdAt: '2026-06-26'
    },
    {
        id: 'tsk-203',
        projectId: 'PRJ-012',
        projectName: 'Globex Cloud Analytics',
        title: 'Finalize Release Candidate regression tests',
        description: 'Run automated end-to-end telemetry pipeline tests and generate the code coverage report.',
        status: 'review',
        priority: 'high',
        assigneeId: 'usr-dev2',
        assigneeName: 'Elena Rostova',
        dueDate: '2026-06-27',
        createdAt: '2026-06-24'
    },
    {
        id: 'tsk-204',
        projectId: 'PRJ-001',
        projectName: 'Acme Core Web App',
        title: 'Submit Alpha Prototype for client approval',
        description: 'Deploy latest staging bundle and upload the staging url deliverable to the client portal.',
        status: 'done',
        priority: 'medium',
        assigneeId: 'usr-pm',
        assigneeName: 'Sarah Jenkins',
        dueDate: '2026-06-24',
        createdAt: '2026-06-22'
    },
    {
        id: 'tsk-205',
        projectId: 'PRJ-013',
        projectName: 'OCP Secure Access Gate',
        title: 'Draft UX layout wireframes',
        description: 'Design the administrative dashboard layouts for user management and role mapping.',
        status: 'in_progress',
        priority: 'medium',
        assigneeId: 'usr-dev',
        assigneeName: 'Alex Rivera',
        dueDate: '2026-07-08',
        createdAt: '2026-06-25'
    }
];

// Initial Shared Documents
export const INITIAL_DOCUMENTS: Document[] = [
    // PRJ-001 documents
    {
        id: 'doc-301',
        name: 'Master Services Agreement - Nexora.pdf',
        category: 'contract',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '1.4 MB',
        uploadedBy: 'Marcus Vance',
        uploadedAt: '2026-04-02',
        version: '1.0',
        projectId: 'PRJ-001'
    },
    {
        id: 'doc-302',
        name: 'Statement of Work - Acme Web Portal.pdf',
        category: 'contract',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '2.1 MB',
        uploadedBy: 'Sarah Jenkins',
        uploadedAt: '2026-04-05',
        version: '1.2',
        projectId: 'PRJ-001'
    },
    {
        id: 'doc-303',
        name: 'Product Requirements Document v2.0.docx',
        category: 'requirement',
        fileUrl: '#',
        fileType: 'Word Document',
        fileSize: '840 KB',
        uploadedBy: 'Sarah Jenkins',
        uploadedAt: '2026-04-12',
        version: '2.0',
        projectId: 'PRJ-001'
    },
    {
        id: 'doc-304',
        name: 'Figma UI-UX Style Guide',
        category: 'design',
        fileUrl: 'https://figma.com',
        fileType: 'Web Link',
        fileSize: '--',
        uploadedBy: 'Alex Rivera',
        uploadedAt: '2026-05-10',
        version: '4.2',
        projectId: 'PRJ-001'
    },
    {
        id: 'doc-305',
        name: 'Security Penetration Test Report.pdf',
        category: 'requirement',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '3.8 MB',
        uploadedBy: 'Elena Rostova',
        uploadedAt: '2026-05-25',
        version: '1.0',
        projectId: 'PRJ-001'
    },
    {
        id: 'doc-306',
        name: 'Frontend Tech Stack Decision.pdf',
        category: 'requirement',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '680 KB',
        uploadedBy: 'Alex Rivera',
        uploadedAt: '2026-06-01',
        version: '1.0',
        projectId: 'PRJ-001'
    },
    {
        id: 'doc-307',
        name: 'CI/CD Pipeline Config Guide.pdf',
        category: 'manual',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '1.1 MB',
        uploadedBy: 'Elena Rostova',
        uploadedAt: '2026-06-10',
        version: '1.0',
        projectId: 'PRJ-001'
    },
    // PRJ-002 documents
    {
        id: 'doc-401',
        name: 'Mobile App Architecture Spec.pdf',
        category: 'requirement',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '2.4 MB',
        uploadedBy: 'Sarah Jenkins',
        uploadedAt: '2026-05-15',
        version: '1.0',
        projectId: 'PRJ-002'
    },
    {
        id: 'doc-402',
        name: 'iOS Design Guidelines.pdf',
        category: 'design',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '4.5 MB',
        uploadedBy: 'Alex Rivera',
        uploadedAt: '2026-05-22',
        version: '2.0',
        projectId: 'PRJ-002'
    },
    // PRJ-003 documents
    {
        id: 'doc-501',
        name: 'Analytics Integration Specification.pdf',
        category: 'requirement',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '1.6 MB',
        uploadedBy: 'Elena Rostova',
        uploadedAt: '2026-03-20',
        version: '1.0',
        projectId: 'PRJ-003'
    },
    // PRJ-012 documents
    {
        id: 'doc-601',
        name: 'Globex Services Agreement.pdf',
        category: 'contract',
        fileUrl: '#',
        fileType: 'PDF Document',
        fileSize: '1.9 MB',
        uploadedBy: 'Marcus Vance',
        uploadedAt: '2026-02-20',
        version: '1.0',
        projectId: 'PRJ-012'
    },
    {
        id: 'doc-602',
        name: 'Cloud Analytics Requirements.docx',
        category: 'requirement',
        fileUrl: '#',
        fileType: 'Word Document',
        fileSize: '1.2 MB',
        uploadedBy: 'Sarah Jenkins',
        uploadedAt: '2026-03-05',
        version: '1.0',
        projectId: 'PRJ-012'
    }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
    { id: '1', title: 'Design specifications uploaded', desc: 'Alex Rivera uploaded Figma UX Style Guide.url', time: '10 mins ago', unread: true },
    { id: '2', title: 'Milestone 2 Completed', desc: 'Sarah Jenkins marked UI/UX Interactive Prototypes as completed.', time: '2 hours ago', unread: true },
    { id: '3', title: 'SOW signed by Admin', desc: 'Marcus Vance countersigned Statement of Work.', time: '1 day ago', unread: false }
];

export const INITIAL_ACTIVITIES: ProjectActivity[] = [];
