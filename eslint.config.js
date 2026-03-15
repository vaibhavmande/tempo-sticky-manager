const js = require("@eslint/js");
const tseslint = require("typescript-eslint");
const react = require("eslint-plugin-react");
const reactHooks = require("eslint-plugin-react-hooks");

module.exports = [
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{js,jsx,ts,tsx}"],
		plugins: {
			react,
			"react-hooks": reactHooks,
		},
		languageOptions: {
			parserOptions: {
				ecmaFeatures: {
					jsx: true,
				},
				ecmaVersion: "latest",
				sourceType: "module",
			},
			globals: {
				browser: true,
				node: true,
				es2021: true,
			},
		},
		settings: {
			react: {
				version: "detect",
			},
		},
		rules: {
			"react/react-in-jsx-scope": "off",
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					argsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/explicit-module-boundary-types": "off",
		},
	},
	{
		ignores: ["dist/", "node_modules/", "build/", "coverage/", "*.config.js"],
	},
	{
		files: ["**/*.test.{js,jsx,ts,tsx}", "**/styleMock.js", "**/setupTests.ts"],
		languageOptions: {
			globals: {
				module: true,
				jest: true,
			},
		},
	},
];
