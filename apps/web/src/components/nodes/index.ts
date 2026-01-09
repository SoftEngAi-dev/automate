import NodeCard from './NodeCard';

// Create nodeTypes registry from the unified NodeCard
// All node types use the same NodeCard component which looks up config from nodeRegistry
export const nodeTypes = {
    // Triggers
    'http-trigger': NodeCard,
    'webhook': NodeCard,
    'schedule': NodeCard,
    'form-submit': NodeCard,
    'email-received': NodeCard,

    // Actions
    'http-request': NodeCard,
    'send-email': NodeCard,
    'database-query': NodeCard,
    'file-upload': NodeCard,
    'notification': NodeCard,
    'wait': NodeCard,

    // Logic
    'if-else': NodeCard,
    'switch': NodeCard,
    'loop': NodeCard,
    'filter': NodeCard,
    'delay': NodeCard,

    // Data
    'transform': NodeCard,
    'parse-json': NodeCard,
    'merge': NodeCard,
    'split': NodeCard,
    'set-variable': NodeCard,
    'javascript': NodeCard,

    // Integrations
    'google-sheets': NodeCard,
    'slack': NodeCard,
    'discord': NodeCard,
    'openai': NodeCard,
    'stripe': NodeCard,
    'notion': NodeCard,
};

export { NodeCard };
