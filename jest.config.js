/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  reporters: [
    'default',
    ['jest-junit', {
      addFileAttribute: 'true',
      ancestorSeparator: ' > ',
      classNameTemplate: '{classname}',
      titleTemplate: '{title}',
    }],
  ],
};
