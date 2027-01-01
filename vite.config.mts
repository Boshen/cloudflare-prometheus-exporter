import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
	test: {
		projects: [
			{
				resolve: {
					alias: {
						"cloudflare:workers": new URL(
							"./src/test/cloudflare-workers.ts",
							import.meta.url,
						).pathname,
					},
				},
				test: {
					name: "unit",
					include: ["src/**/*.test.ts"],
				},
			},
			{
				plugins: [
					cloudflareTest({
						wrangler: {
							configPath:
								process.env.COLO_TEST_CONFIG ??
								"./test/integration/wrangler.test.jsonc",
						},
					}),
				],
				test: {
					name: "integration",
					// The Workers test plugin loses the source maps of files from Vitest's
					// module cache, so failures would point at the wrong line.
					fsModuleCache: false,
					include: ["test/integration/**/*.test.ts"],
					testTimeout: 30_000,
				},
			},
		],
	},
	fmt: {
		printWidth: 80,
		useTabs: true,
		embeddedLanguageFormatting: "off",
		sortPackageJson: false,
		// Same order as Biome. A blank line starts a new block.
		sortImports: {
			customGroups: [
				{ groupName: "protocol", elementNamePattern: ["*:*", "*:*/**"] },
			],
			groups: [
				"protocol",
				["type-external", "value-external"],
				["type-internal", "value-internal", "type-subpath", "value-subpath"],
				["type-parent", "value-parent"],
				["type-sibling", "value-sibling", "type-index", "value-index"],
				"unknown",
			],
			newlinesBetween: false,
			partitionByNewline: true,
		},
		overrides: [{ files: ["**/*.jsonc"], options: { trailingComma: "none" } }],
		ignorePatterns: [
			"worker-configuration.d.ts",
			"src/cloudflare/gql/graphql-env.d.ts",
			"src/cloudflare/gql/schema.gql",
			// Not formatted before.
			"**/*.md",
			"**/*.yml",
		],
	},
	lint: {
		extends: [cloudflare],
		env: cloudflare.env,
		ignorePatterns: [
			...cloudflare.ignorePatterns,
			"worker-configuration.d.ts",
			"src/cloudflare/gql/graphql-env.d.ts",
		],
		options: {
			// Covers the same files as `tsc --noEmit`.
			typeAware: true,
			typeCheck: true,
		},
		settings: {
			// Hono JSX uses HTML attribute names.
			"jsx-a11y": { attributes: { for: ["for"] } },
		},
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",

			// Carried over from the Biome recommended rules; not in the preset.
			// Biome also runs all of its recommended rules, so some problems are reported twice.
			"jsx-a11y/no-access-key": "error",
			"jsx-a11y/no-aria-hidden-on-focusable": "error",
			"jsx-a11y/aria-unsupported-elements": "error",
			"jsx-a11y/no-autofocus": "error",
			"jsx-a11y/no-distracting-elements": "error",
			"jsx-a11y/scope": "error",
			"jsx-a11y/no-interactive-element-to-noninteractive-role": "error",
			"jsx-a11y/label-has-associated-control": "error",
			"jsx-a11y/no-noninteractive-element-to-interactive-role": "error",
			"jsx-a11y/no-noninteractive-tabindex": "error",
			"jsx-a11y/tabindex-no-positive": "error",
			"jsx-a11y/img-redundant-alt": "error",
			"jsx-a11y/no-redundant-roles": "error",
			"jsx-a11y/no-static-element-interactions": [
				"error",
				{
					handlers: [
						"onClick",
						"onContextMenu",
						"onDblClick",
						"onDoubleClick",
						"onDrag",
						"onDragEnd",
						"onDragEnter",
						"onDragExit",
						"onDragLeave",
						"onDragOver",
						"onDragStart",
						"onDrop",
						"onMouseDown",
						"onMouseEnter",
						"onMouseLeave",
						"onMouseMove",
						"onMouseOut",
						"onMouseOver",
						"onMouseUp",
						"onKeyDown",
						"onKeyPress",
						"onKeyUp",
						"onFocus",
						"onBlur",
					],
				},
			],
			"jsx-a11y/anchor-has-content": "error",
			"jsx-a11y/aria-activedescendant-has-tabindex": "error",
			"jsx-a11y/role-has-required-aria-props": "error",
			"jsx-a11y/role-supports-aria-props": "error",
			"jsx-a11y/interactive-supports-focus": "error",
			"jsx-a11y/heading-has-content": "error",
			"jsx-a11y/html-has-lang": "error",
			"jsx-a11y/iframe-has-title": "error",
			"jsx-a11y/click-events-have-key-events": "error",
			"jsx-a11y/mouse-events-have-key-events": "error",
			"jsx-a11y/prefer-tag-over-role": "error",
			"jsx-a11y/media-has-caption": "error",
			"jsx-a11y/anchor-is-valid": "error",
			"jsx-a11y/aria-props": "error",
			"jsx-a11y/aria-role": "error",
			"jsx-a11y/aria-proptypes": "error",
			"jsx-a11y/autocomplete-valid": "error",
			"jsx-a11y/lang": "error",
			"eslint/prefer-rest-params": "error",
			"eslint/no-sequences": ["error", { allowInParentheses: false }],
			"unicorn/no-static-only-class": "error",
			"eslint/no-useless-constructor": "error",
			"react/jsx-no-useless-fragment": "error",
			"eslint/no-extra-label": "error",
			"eslint/no-lone-blocks": "error",
			"unicorn/no-useless-switch-case": "error",
			"eslint/no-unneeded-ternary": "error",
			"typescript/no-this-alias": "error",
			"unicorn/prefer-date-now": "error",
			"eslint/prefer-numeric-literals": "error",
			"typescript/prefer-optional-chain": "error",
			"eslint/prefer-regex-literals": "error",
			"typescript/dot-notation": "error",
			"eslint/no-constructor-return": "error",
			"eslint/no-inner-declarations": "error",
			"eslint/no-use-before-define": [
				"error",
				{ functions: false, classes: false, variables: false },
			],
			"eslint/radix": "error",
			"oxc/no-const-enum": "error",
			"typescript/consistent-type-exports": "error",
			"typescript/prefer-literal-enum-member": "error",
			"typescript/prefer-function-type": "error",
			"eslint/prefer-exponentiation-operator": "error",
			"eslint/prefer-template": "error",
			"eslint/no-return-assign": "error",
			"eslint/no-label-var": "error",
			"typescript/no-invalid-void-type": "error",
			"unicorn/no-document-cookie": "error",
			"eslint/no-template-curly-in-string": "error",
			"unicorn/no-thenable": "error",
			"eslint/default-case-last": "error",
			"unicorn/no-instanceof-array": "error",
			"react/void-dom-elements-no-children": "error",
			"eslint/array-callback-return": ["error", { checkForEach: true }],
			"eslint/no-labels": ["error", { allowLoop: true }],
			"typescript/adjacent-overload-signatures": "error",
			// Reports "use strict", which modules do not need.
			"unicorn/prefer-module": "error",
			// Sorts the names inside the braces. Oxfmt sorts the declarations.
			"eslint/sort-imports": [
				"error",
				{ ignoreCase: true, ignoreDeclarationSort: true },
			],
			"eslint/no-useless-computed-key": "error",

			// Same behavior as Biome: `== null` is allowed.
			"eslint/eqeqeq": ["error", "always", { null: "ignore" }],

			// React only. This project uses Hono JSX, which takes `class` and `for`.
			"react/no-unescaped-entities": "off",
			"react/no-unknown-property": "off",

			// Style only. Enabling these rewrites hundreds of lines and conflicts with open pull requests.
			"eslint/curly": "off",
			"import/consistent-type-specifier-style": "off",
			"typescript/array-type": "off",
			"unicorn/catch-error-name": "off",
			"unicorn/no-hex-escape": "off",
			"unicorn/numeric-separators-style": "off",
			"unicorn/prefer-string-raw": "off",
			"unicorn/prefer-string-replace-all": "off",
			"unicorn/text-encoding-identifier-case": "off",

			// Log fields, storage chunks and Zod input are `unknown` at the boundary by design.
			"quality/no-unknown-returns": "off",
			"quality/no-unsafe-dictionary-type": "off",
			"typescript/no-unsafe-type-assertion": "off",

			// Generators without a declared `TNext` infer `any` for it.
			"typescript/no-unsafe-argument": "off",

			// Existing structure.
			"@nkzw/no-instanceof": "off",
			"quality/no-array-filter-map": "off",
			"quality/no-conditional-empty-object-spread": "off",
			"unicorn/consistent-function-scoping": "off",
		},
		overrides: [
			{
				files: ["**/*.test.ts", "test/**"],
				rules: {
					// Tests build partial mocks and wrap values in proxies.
					"quality/no-chained-type-assertions": "off",
					"quality/no-reflect-get": "off",
					"typescript/no-unsafe-return": "off",
				},
			},
			{
				// Carried over from Biome. The preset turns these off for TypeScript or
				// test files, so this comes last.
				files: ["**/*"],
				rules: {
					"eslint/constructor-super": "error",
					"eslint/getter-return": "error",
					"eslint/no-class-assign": "error",
					"eslint/no-const-assign": "error",
					"eslint/no-dupe-class-members": "error",
					"eslint/no-dupe-keys": "error",
					"eslint/no-func-assign": "error",
					"eslint/no-import-assign": "error",
					"eslint/no-new-native-nonconstructor": "error",
					"eslint/no-obj-calls": "error",
					"eslint/no-setter-return": "error",
					"eslint/no-this-before-super": "error",
					"eslint/no-unreachable": "error",
					"eslint/no-unsafe-negation": "error",
					"eslint/no-with": "error",
					"eslint/no-unused-vars": [
						"error",
						{ args: "all", argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
					],
					"typescript/no-explicit-any": "error",
					"typescript/no-non-null-assertion": "error",
				},
			},
		],
	},
});
