export interface RuleMeta {
  type?: string;
  deprecated?: boolean | { replacedBy?: { rule?: { name?: string } }[] };
  replacedBy?: string[];
  fixable?: string | null;
  hasSuggestions?: boolean;
  docs?: {
    description?: string;
    recommended?: boolean | string | { recommended?: boolean };
    requiresTypeChecking?: boolean;
    url?: string;
  };
}

export interface PluginLoader {
  key: string;
  loadRules: () => Promise<Map<string, { meta?: RuleMeta }>>;
}

export const pluginLoaders: PluginLoader[] = [
  {
    key: "eslint",
    loadRules: () =>
      import("eslint/use-at-your-own-risk").then(
        (m) => m.builtinRules as Map<string, { meta?: RuleMeta }>,
      ),
  },
  {
    key: "@typescript-eslint",
    loadRules: () =>
      import("@typescript-eslint/eslint-plugin").then((m) => {
        const plugin = (m.default ?? m) as {
          rules: Record<string, { meta?: RuleMeta }>;
        };
        return new Map(Object.entries(plugin.rules));
      }),
  },
  {
    key: "unicorn",
    loadRules: () =>
      import("eslint-plugin-unicorn").then(
        (m) =>
          new Map(
            Object.entries(
              (m.default as { rules: Record<string, { meta?: RuleMeta }> })
                .rules,
            ),
          ),
      ),
  },
  {
    key: "import-x",
    loadRules: () =>
      import("eslint-plugin-import-x").then(
        (m) =>
          new Map(
            Object.entries(
              (m.default as { rules: Record<string, { meta?: RuleMeta }> })
                .rules,
            ),
          ),
      ),
  },
  {
    key: "react-hooks",
    loadRules: () =>
      import("eslint-plugin-react-hooks").then(
        (m) =>
          new Map(
            Object.entries(
              (m.default as { rules: Record<string, { meta?: RuleMeta }> })
                .rules,
            ),
          ),
      ),
  },
  {
    key: "react",
    loadRules: () =>
      import("eslint-plugin-react").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "jsx-a11y",
    loadRules: () =>
      import("eslint-plugin-jsx-a11y").then(
        (m) =>
          new Map(
            Object.entries(
              (m.default as { rules: Record<string, { meta?: RuleMeta }> })
                .rules,
            ),
          ),
      ),
  },
  {
    key: "n",
    loadRules: () =>
      import("eslint-plugin-n").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "promise",
    loadRules: () =>
      import("eslint-plugin-promise").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "jest",
    loadRules: () =>
      import("eslint-plugin-jest").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "vitest",
    loadRules: () =>
      import("@vitest/eslint-plugin").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "vue",
    loadRules: () =>
      import("eslint-plugin-vue").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "@stylistic",
    loadRules: () =>
      import("@stylistic/eslint-plugin").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "regexp",
    loadRules: () =>
      import("eslint-plugin-regexp").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
  {
    key: "security",
    loadRules: () =>
      import("eslint-plugin-security").then(
        (m) =>
          new Map(
            Object.entries(
              ((m.default ?? m) as {
                rules: Record<string, { meta?: RuleMeta }>;
              }).rules,
            ),
          ),
      ),
  },
];
