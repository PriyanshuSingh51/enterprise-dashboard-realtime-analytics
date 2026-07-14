export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEach: [],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@features/(.*)$': '<rootDir>/src/features/$1',
    '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^@services/(.*)$': '<rootDir>/src/services/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '\\.css$': 'identity-obj-proxy'
  }
};
