module.exports = {
	testEnvironment: 'jsdom',
	transform: {
		'^.+\\.[tj]sx?$': 'babel-jest'
	},
	moduleNameMapper: {
		'\\.(css)$': '<rootDir>/tests/styleMock.js'
	},
	setupFilesAfterEnv: ['<rootDir>/setupTests.js']
}
