module.exports = {
  roots: [
    '<rootDir>/src',
  ],
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/__mocks__/fileMock.js',
    '\\.(css|scss)$': '<rootDir>/__mocks__/styleMock.js',
    '^@/(.*)$': '<rootDir>/src/components/$1',
    '^@icons/(.*)$': '<rootDir>/src/assets/Icons/$1',
    '^@nav/(.*)$': '<rootDir>/src/assets/nav/$1',
    '^@info/(.*)$': '<rootDir>/src/assets/info/$1',
    '^@ui/(.*)$': '<rootDir>/src/assets/ui/$1',
    '^@themes/(.*)$': '<rootDir>/src/assets/themes/$1',
    '^@controls/(.*)$': '<rootDir>/src/assets/controls/$1',
    '^@settings/(.*)$': '<rootDir>/src/assets/settings/$1',
    '^@logo/(.*)$': '<rootDir>/src/assets/app/$1',
    '^@modules/(.*)$': '<rootDir>/src/modules/$1',
    '^@interfaces/(.*)$': '<rootDir>/src/interfaces/$1',
    '^@helpers/(.*)$': '<rootDir>/src/helpers/$1',
    '^@pages/(.*)$': '<rootDir>/src/pages/$1',
    '^@slices/(.*)$': '<rootDir>/src/slices/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^@redux/(.*)$': '<rootDir>/src/redux/$1',
  },
  testMatch: [
    '**/__tests__/**/*.+(ts|tsx|js)',
    '**/?(*.)+(spec|test).+(ts|tsx|js)',
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
};
