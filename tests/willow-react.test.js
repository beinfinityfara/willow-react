// tests/willow-react.test.js
/**
 * Tests for willow-react module
 */

const { willow-react } = require('../src/willow-react');

describe('willow-react', () => {
    let instance;

    beforeEach(() => {
        instance = new willow-react({ verbose: false });
    });

    test('should create instance with default config', () => {
        expect(instance).toBeDefined();
        expect(instance.timeout).toBe(30000);
        expect(instance.maxRetries).toBe(3);
    });

    test('should execute successfully', async () => {
        const result = await instance.execute();
        expect(result.success).toBe(true);
        expect(result.message).toBeTruthy();
    });

    test('should process data', async () => {
        const result = await instance.process();
        expect(result.processed).toBe(true);
    });
});
