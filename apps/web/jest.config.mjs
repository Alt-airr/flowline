import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });

export default createJestConfig({
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@flowline/contracts$': '<rootDir>/../../packages/contracts/src/index.ts',
    '^@/components$': '<rootDir>/shared/components',
    '^@/components/(.*)$': '<rootDir>/shared/components/$1',
    '^@/constants$': '<rootDir>/shared/constants',
    '^@/hooks$': '<rootDir>/shared/hooks',
    '^@/theme$': '<rootDir>/shared/theme',
    '^@/types$': '<rootDir>/shared/types',
    '^@/utils$': '<rootDir>/shared/utils',
    '^@/store$': '<rootDir>/store',
    '^@/store/(.*)$': '<rootDir>/store/$1',
    '^@/api/(.*)$': '<rootDir>/api/$1',
    '^@/config/(.*)$': '<rootDir>/config/$1',
    '^@/models/(.*)$': '<rootDir>/models/$1',
    '^@/modules/(.*)$': '<rootDir>/modules/$1',
    '^@/testing/(.*)$': '<rootDir>/shared/testing/$1',
    '^@/styles/(.*)$': '<rootDir>/styles/$1',
  },
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
});
