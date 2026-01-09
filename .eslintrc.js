module.exports = {
    root: true,
    env: {
        node: true,
        es2021: true,
    },
    parser: '@typescript-eslint/parser',
    plugins: ['@typescript-eslint', 'prettier'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:prettier/recommended',
    ],
    rules: {
        'prettier/prettier': 'error',
        // Custom rules can be added here
        '@typescript-eslint/no-explicit-any': 'warn',
    },
    ignorePatterns: ['dist', 'node_modules', '.turbo', 'coverage'],
};
