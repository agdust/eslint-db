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
];
