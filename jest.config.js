module.exports = {
  moduleFileExtensions: ['tsx', 'js', 'json'],
  setupFiles: [require.resolve('./jest.setup.js')],
  testEnvironment: 'jsdom',
  testRegex: '/src/.*.test.tsx$',
  transform: {
    '^.+\\.[tj]sx?$': ['@swc/jest', {
      jsc: {
        parser: {
          syntax: 'typescript',
          tsx: true,
        },
        transform: {
          react: {
            runtime: 'classic',
          },
        },
      },
    }],
  },
  transformIgnorePatterns: ['/node_modules/(?!(color|color-convert|color-string|color-name|react-router|@remix-run)/)'],
}
