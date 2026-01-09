const API_URL = 'http://localhost:3000'; // Assuming default NestJS port

export const api = {
    getWorkflows: async () => {
        const res = await fetch(`${API_URL}/workflows`);
        return res.json();
    },

    getWorkflow: async (id: string) => {
        const res = await fetch(`${API_URL}/workflows/${id}`);
        return res.json();
    },

    createWorkflow: async (data: { name: string; definition: any }) => {
        const res = await fetch(`${API_URL}/workflows`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return res.json();
    },

    updateWorkflow: async (id: string, data: { name?: string; definition?: any }) => {
        const res = await fetch(`${API_URL}/workflows/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return res.json();
    },

    deleteWorkflow: async (id: string) => {
        const res = await fetch(`${API_URL}/workflows/${id}`, {
            method: 'DELETE',
        });
        return res.json();
    },

    triggerWorkflow: async (id: string, input: any = {}) => {
        const res = await fetch(`${API_URL}/workflows/${id}/trigger`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
        });
        return res.json();
    },
};
