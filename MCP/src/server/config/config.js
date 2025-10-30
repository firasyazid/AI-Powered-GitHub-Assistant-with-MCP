export const config = {
    server: {
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development'
    },
    // GitHub token is now per-user, not global
    llm: {
        url: process.env.LM_STUDIO_URL || 'http://localhost:1234',
        model: process.env.LM_STUDIO_MODEL || 'llama-3.2-1b-instruct',
        maxTokens: 500,
        temperature: 0.7
    },
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
};

// Validate required configuration
const validateConfig = () => {
    // No global GitHub token required
};

validateConfig();

export default config;