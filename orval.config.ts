import { defineConfig } from 'orval';

export default defineConfig({
    sdk: {
        input: '../dist/openapi.yaml',
        output: {
            target: './src/generated/sdk.ts',
            mode: 'split',
            client: 'fetch',
            clean: true,
            urlEncodeParameters: true,
            override: {
                mutator: { path: './src/mutator.ts', name: 'authFetch' },
                // The spec's response components already end in `Response`.
                components: { responses: { suffix: '' } },
                fetch: { includeSecurity: true },
            },
        },
    },
});
