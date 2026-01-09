import {
    Globe,
    Webhook,
    Clock,
    FileInput,
    MailOpen,
    Send,
    Mail,
    Database,
    Upload,
    Bell,
    Timer,
    GitBranch,
    GitFork,
    Repeat,
    Filter,
    Clock3,
    Shuffle,
    Braces,
    Combine,
    Split,
    Variable,
    Code,
    Sheet,
    MessageSquare,
    MessagesSquare,
    Brain,
    CreditCard,
    BookOpen,
    type LucideIcon,
} from 'lucide-react';

export type NodeCategory = 'triggers' | 'actions' | 'logic' | 'data' | 'integrations';

export interface NodeTypeConfig {
    type: string;
    label: string;
    description: string;
    icon: LucideIcon;
    category: NodeCategory;
    color: string;
    inputs: number;
    outputs: number;
    outputLabels?: string[];
    configFields?: ConfigField[];
}

export interface ConfigField {
    name: string;
    label: string;
    type: 'text' | 'textarea' | 'select' | 'number' | 'boolean';
    options?: { value: string; label: string }[];
    placeholder?: string;
    required?: boolean;
}

export const categoryColors: Record<NodeCategory, string> = {
    triggers: '#7c3aed',
    actions: '#3b82f6',
    logic: '#f59e0b',
    data: '#10b981',
    integrations: '#ec4899',
};

export const categoryLabels: Record<NodeCategory, string> = {
    triggers: 'Triggers',
    actions: 'Actions',
    logic: 'Logic',
    data: 'Data',
    integrations: 'Integrations',
};

export const categoryIcons: Record<NodeCategory, LucideIcon> = {
    triggers: Globe,
    actions: Send,
    logic: GitBranch,
    data: Shuffle,
    integrations: Brain,
};

export const nodeRegistry: NodeTypeConfig[] = [
    // ===== TRIGGERS =====
    {
        type: 'http-trigger',
        label: 'HTTP Trigger',
        description: 'Start workflow via HTTP request',
        icon: Globe,
        category: 'triggers',
        color: categoryColors.triggers,
        inputs: 0,
        outputs: 1,
        configFields: [
            {
                name: 'method', label: 'HTTP Method', type: 'select', options: [
                    { value: 'GET', label: 'GET' },
                    { value: 'POST', label: 'POST' },
                    { value: 'PUT', label: 'PUT' },
                    { value: 'DELETE', label: 'DELETE' },
                ]
            },
            { name: 'path', label: 'Endpoint Path', type: 'text', placeholder: '/api/webhook' },
        ],
    },
    {
        type: 'webhook',
        label: 'Webhook',
        description: 'Listen for external webhook calls',
        icon: Webhook,
        category: 'triggers',
        color: categoryColors.triggers,
        inputs: 0,
        outputs: 1,
        configFields: [
            { name: 'secret', label: 'Webhook Secret', type: 'text', placeholder: 'Optional secret key' },
        ],
    },
    {
        type: 'schedule',
        label: 'Schedule',
        description: 'Run on a cron schedule',
        icon: Clock,
        category: 'triggers',
        color: categoryColors.triggers,
        inputs: 0,
        outputs: 1,
        configFields: [
            { name: 'cron', label: 'Cron Expression', type: 'text', placeholder: '0 * * * *' },
            { name: 'timezone', label: 'Timezone', type: 'text', placeholder: 'America/New_York' },
        ],
    },
    {
        type: 'form-submit',
        label: 'Form Submit',
        description: 'Trigger when form is submitted',
        icon: FileInput,
        category: 'triggers',
        color: categoryColors.triggers,
        inputs: 0,
        outputs: 1,
        configFields: [
            { name: 'formId', label: 'Form ID', type: 'text', required: true },
        ],
    },
    {
        type: 'email-received',
        label: 'Email Received',
        description: 'Trigger when email arrives',
        icon: MailOpen,
        category: 'triggers',
        color: categoryColors.triggers,
        inputs: 0,
        outputs: 1,
        configFields: [
            { name: 'mailbox', label: 'Mailbox', type: 'text', placeholder: 'inbox' },
            { name: 'filter', label: 'Subject Filter', type: 'text', placeholder: 'Optional filter' },
        ],
    },

    // ===== ACTIONS =====
    {
        type: 'http-request',
        label: 'HTTP Request',
        description: 'Make HTTP/API calls',
        icon: Send,
        category: 'actions',
        color: categoryColors.actions,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'url', label: 'URL', type: 'text', placeholder: 'https://api.example.com', required: true },
            {
                name: 'method', label: 'Method', type: 'select', options: [
                    { value: 'GET', label: 'GET' },
                    { value: 'POST', label: 'POST' },
                    { value: 'PUT', label: 'PUT' },
                    { value: 'PATCH', label: 'PATCH' },
                    { value: 'DELETE', label: 'DELETE' },
                ]
            },
            { name: 'headers', label: 'Headers (JSON)', type: 'textarea', placeholder: '{"Content-Type": "application/json"}' },
            { name: 'body', label: 'Body', type: 'textarea', placeholder: 'Request body' },
        ],
    },
    {
        type: 'send-email',
        label: 'Send Email',
        description: 'Send email via SMTP',
        icon: Mail,
        category: 'actions',
        color: categoryColors.actions,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'to', label: 'To', type: 'text', required: true },
            { name: 'subject', label: 'Subject', type: 'text', required: true },
            { name: 'body', label: 'Body', type: 'textarea', required: true },
            { name: 'html', label: 'HTML Email', type: 'boolean' },
        ],
    },
    {
        type: 'database-query',
        label: 'Database Query',
        description: 'Execute SQL queries',
        icon: Database,
        category: 'actions',
        color: categoryColors.actions,
        inputs: 1,
        outputs: 1,
        configFields: [
            {
                name: 'connection', label: 'Connection', type: 'select', options: [
                    { value: 'postgres', label: 'PostgreSQL' },
                    { value: 'mysql', label: 'MySQL' },
                    { value: 'mongodb', label: 'MongoDB' },
                ]
            },
            { name: 'query', label: 'Query', type: 'textarea', placeholder: 'SELECT * FROM users', required: true },
        ],
    },
    {
        type: 'file-upload',
        label: 'File Upload',
        description: 'Upload files to storage',
        icon: Upload,
        category: 'actions',
        color: categoryColors.actions,
        inputs: 1,
        outputs: 1,
        configFields: [
            {
                name: 'destination', label: 'Destination', type: 'select', options: [
                    { value: 's3', label: 'Amazon S3' },
                    { value: 'gcs', label: 'Google Cloud Storage' },
                    { value: 'azure', label: 'Azure Blob' },
                ]
            },
            { name: 'bucket', label: 'Bucket Name', type: 'text', required: true },
            { name: 'path', label: 'File Path', type: 'text' },
        ],
    },
    {
        type: 'notification',
        label: 'Notification',
        description: 'Send push notifications',
        icon: Bell,
        category: 'actions',
        color: categoryColors.actions,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'title', label: 'Title', type: 'text', required: true },
            { name: 'message', label: 'Message', type: 'textarea', required: true },
            { name: 'channel', label: 'Channel', type: 'text' },
        ],
    },
    {
        type: 'wait',
        label: 'Wait',
        description: 'Pause workflow execution',
        icon: Timer,
        category: 'actions',
        color: categoryColors.actions,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'duration', label: 'Duration (seconds)', type: 'number', required: true },
        ],
    },

    // ===== LOGIC =====
    {
        type: 'if-else',
        label: 'If/Else',
        description: 'Conditional branching',
        icon: GitBranch,
        category: 'logic',
        color: categoryColors.logic,
        inputs: 1,
        outputs: 2,
        outputLabels: ['True', 'False'],
        configFields: [
            { name: 'condition', label: 'Condition', type: 'textarea', placeholder: 'data.status === "success"', required: true },
        ],
    },
    {
        type: 'switch',
        label: 'Switch',
        description: 'Multi-way branching',
        icon: GitFork,
        category: 'logic',
        color: categoryColors.logic,
        inputs: 1,
        outputs: 4,
        outputLabels: ['Case 1', 'Case 2', 'Case 3', 'Default'],
        configFields: [
            { name: 'expression', label: 'Switch Expression', type: 'text', required: true },
            { name: 'cases', label: 'Cases (JSON array)', type: 'textarea', placeholder: '["value1", "value2", "value3"]' },
        ],
    },
    {
        type: 'loop',
        label: 'Loop',
        description: 'Iterate over array items',
        icon: Repeat,
        category: 'logic',
        color: categoryColors.logic,
        inputs: 1,
        outputs: 2,
        outputLabels: ['Each Item', 'Complete'],
        configFields: [
            { name: 'arrayPath', label: 'Array Path', type: 'text', placeholder: 'data.items', required: true },
        ],
    },
    {
        type: 'filter',
        label: 'Filter',
        description: 'Filter data items',
        icon: Filter,
        category: 'logic',
        color: categoryColors.logic,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'condition', label: 'Filter Condition', type: 'textarea', placeholder: 'item.active === true', required: true },
        ],
    },
    {
        type: 'delay',
        label: 'Delay',
        description: 'Add time delay',
        icon: Clock3,
        category: 'logic',
        color: categoryColors.logic,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'delay', label: 'Delay (ms)', type: 'number', required: true },
            { name: 'until', label: 'Or Until (ISO date)', type: 'text', placeholder: '2024-12-31T23:59:59Z' },
        ],
    },

    // ===== DATA =====
    {
        type: 'transform',
        label: 'Transform',
        description: 'Transform data structure',
        icon: Shuffle,
        category: 'data',
        color: categoryColors.data,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'mapping', label: 'Mapping (JSON)', type: 'textarea', placeholder: '{"newField": "{{data.oldField}}"}', required: true },
        ],
    },
    {
        type: 'parse-json',
        label: 'Parse JSON',
        description: 'Parse JSON string to object',
        icon: Braces,
        category: 'data',
        color: categoryColors.data,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'path', label: 'JSON String Path', type: 'text', placeholder: 'data.jsonString' },
        ],
    },
    {
        type: 'merge',
        label: 'Merge',
        description: 'Merge multiple data sources',
        icon: Combine,
        category: 'data',
        color: categoryColors.data,
        inputs: 2,
        outputs: 1,
        configFields: [
            {
                name: 'mode', label: 'Merge Mode', type: 'select', options: [
                    { value: 'shallow', label: 'Shallow Merge' },
                    { value: 'deep', label: 'Deep Merge' },
                    { value: 'concat', label: 'Concatenate Arrays' },
                ]
            },
        ],
    },
    {
        type: 'split',
        label: 'Split',
        description: 'Split data into multiple outputs',
        icon: Split,
        category: 'data',
        color: categoryColors.data,
        inputs: 1,
        outputs: 2,
        configFields: [
            { name: 'splitBy', label: 'Split By', type: 'text', placeholder: 'Path or index' },
        ],
    },
    {
        type: 'set-variable',
        label: 'Set Variable',
        description: 'Store data in workflow variable',
        icon: Variable,
        category: 'data',
        color: categoryColors.data,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'name', label: 'Variable Name', type: 'text', required: true },
            { name: 'value', label: 'Value', type: 'textarea', required: true },
        ],
    },
    {
        type: 'javascript',
        label: 'JavaScript',
        description: 'Run custom JavaScript code',
        icon: Code,
        category: 'data',
        color: categoryColors.data,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'code', label: 'JavaScript Code', type: 'textarea', placeholder: 'return { result: data.value * 2 };', required: true },
        ],
    },

    // ===== INTEGRATIONS =====
    {
        type: 'google-sheets',
        label: 'Google Sheets',
        description: 'Read/write Google Sheets',
        icon: Sheet,
        category: 'integrations',
        color: categoryColors.integrations,
        inputs: 1,
        outputs: 1,
        configFields: [
            {
                name: 'operation', label: 'Operation', type: 'select', options: [
                    { value: 'read', label: 'Read Rows' },
                    { value: 'append', label: 'Append Row' },
                    { value: 'update', label: 'Update Row' },
                    { value: 'delete', label: 'Delete Row' },
                ]
            },
            { name: 'spreadsheetId', label: 'Spreadsheet ID', type: 'text', required: true },
            { name: 'range', label: 'Range', type: 'text', placeholder: 'Sheet1!A:Z' },
        ],
    },
    {
        type: 'slack',
        label: 'Slack',
        description: 'Send Slack messages',
        icon: MessageSquare,
        category: 'integrations',
        color: categoryColors.integrations,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'channel', label: 'Channel', type: 'text', placeholder: '#general', required: true },
            { name: 'message', label: 'Message', type: 'textarea', required: true },
            { name: 'username', label: 'Bot Username', type: 'text' },
        ],
    },
    {
        type: 'discord',
        label: 'Discord',
        description: 'Discord bot actions',
        icon: MessagesSquare,
        category: 'integrations',
        color: categoryColors.integrations,
        inputs: 1,
        outputs: 1,
        configFields: [
            { name: 'webhookUrl', label: 'Webhook URL', type: 'text', required: true },
            { name: 'content', label: 'Message', type: 'textarea', required: true },
            { name: 'embeds', label: 'Embeds (JSON)', type: 'textarea' },
        ],
    },
    {
        type: 'openai',
        label: 'OpenAI',
        description: 'GPT completions & AI',
        icon: Brain,
        category: 'integrations',
        color: categoryColors.integrations,
        inputs: 1,
        outputs: 1,
        configFields: [
            {
                name: 'model', label: 'Model', type: 'select', options: [
                    { value: 'gpt-4', label: 'GPT-4' },
                    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
                    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
                ]
            },
            { name: 'prompt', label: 'Prompt', type: 'textarea', required: true },
            { name: 'temperature', label: 'Temperature', type: 'number' },
        ],
    },
    {
        type: 'stripe',
        label: 'Stripe',
        description: 'Payment processing',
        icon: CreditCard,
        category: 'integrations',
        color: categoryColors.integrations,
        inputs: 1,
        outputs: 1,
        configFields: [
            {
                name: 'action', label: 'Action', type: 'select', options: [
                    { value: 'create-payment', label: 'Create Payment Intent' },
                    { value: 'get-customer', label: 'Get Customer' },
                    { value: 'create-subscription', label: 'Create Subscription' },
                ]
            },
            { name: 'amount', label: 'Amount (cents)', type: 'number' },
            { name: 'currency', label: 'Currency', type: 'text', placeholder: 'usd' },
        ],
    },
    {
        type: 'notion',
        label: 'Notion',
        description: 'Notion database operations',
        icon: BookOpen,
        category: 'integrations',
        color: categoryColors.integrations,
        inputs: 1,
        outputs: 1,
        configFields: [
            {
                name: 'operation', label: 'Operation', type: 'select', options: [
                    { value: 'query', label: 'Query Database' },
                    { value: 'create', label: 'Create Page' },
                    { value: 'update', label: 'Update Page' },
                ]
            },
            { name: 'databaseId', label: 'Database ID', type: 'text', required: true },
            { name: 'properties', label: 'Properties (JSON)', type: 'textarea' },
        ],
    },
];

// Helper to get nodes by category
export const getNodesByCategory = (category: NodeCategory): NodeTypeConfig[] => {
    return nodeRegistry.filter((node) => node.category === category);
};

// Helper to get node config by type
export const getNodeConfig = (type: string): NodeTypeConfig | undefined => {
    return nodeRegistry.find((node) => node.type === type);
};

// All categories in display order
export const categories: NodeCategory[] = ['triggers', 'actions', 'logic', 'data', 'integrations'];
