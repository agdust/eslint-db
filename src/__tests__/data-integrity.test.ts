import { describe, it, expect } from "vitest";
import {
  plugins,
  relationships,
  tags,
  sets,
  eslintTypes,
  relationshipTypes,
} from "../index.js";

const validTags = [
  ...Object.values(tags.category),
  ...Object.values(tags.scope),
  ...Object.values(tags.feature),
];

const validEslintTypes = Object.values(eslintTypes);
const validScores = [1, 2, 3, 4, 5];
const validRelationshipTypes = Object.values(relationshipTypes);

function getAllQualifiedRuleIds(): Set<string> {
  const ids = new Set<string>();
  for (const [, plugin] of Object.entries(plugins)) {
    for (const ruleName of Object.keys(plugin.rules)) {
      ids.add(`${plugin.name}/${ruleName}`);
    }
  }
  return ids;
}

describe("plugin data", () => {
  for (const [key, plugin] of Object.entries(plugins)) {
    describe(`plugin: ${key}`, () => {
      it("should have required plugin fields", () => {
        expect(plugin.name).toBeTruthy();
        expect(plugin.packageName).toBeTruthy();
        expect(plugin.description).toBeTruthy();
        expect(plugin.url).toMatch(/^https?:\/\//);
        expect(plugin.npmUrl).toMatch(/^https:\/\/www\.npmjs\.com\/package\//);
        expect(plugin.verifiedVersion).toBeTruthy();
        expect(plugin.verifiedVersion).toMatch(/^\d+\.\d+\.\d+/);
      });

      it("should have at least one rule", () => {
        expect(Object.keys(plugin.rules).length).toBeGreaterThan(0);
      });

      it("should have no duplicate rule names", () => {
        const ruleNames = Object.keys(plugin.rules);
        const uniqueNames = new Set(ruleNames);
        expect(ruleNames.length).toBe(uniqueNames.size);
      });

      for (const [ruleName, rule] of Object.entries(plugin.rules)) {
        describe(`rule: ${ruleName}`, () => {
          it("should have name matching its key", () => {
            expect(rule.name).toBe(ruleName);
          });

          it("should have a non-empty description", () => {
            expect(rule.description).toBeTruthy();
          });

          it("should have valid tags", () => {
            expect(Array.isArray(rule.tags)).toBe(true);
            for (const tag of rule.tags) {
              expect(validTags).toContain(tag);
            }
          });

          it("should have a valid eslintType", () => {
            expect(validEslintTypes).toContain(rule.eslintType);
          });

          it("should have valid rates", () => {
            expect(rule.rates).toBeDefined();
            for (const key of [
              "simplicity",
              "usefulness",
              "consensus",
              "reliability",
            ] as const) {
              const val = rule.rates[key];
              if (val !== null) {
                expect(validScores).toContain(val);
              }
            }
          });

          it("should have boolean isDeprecated flag", () => {
            expect(typeof rule.isDeprecated).toBe("boolean");
          });

          it("should have boolean validated flag", () => {
            expect(typeof rule.validated).toBe("boolean");
          });

          it("should have boolean hasAutoFix flag", () => {
            expect(typeof rule.hasAutoFix).toBe("boolean");
          });

          it("should have boolean hasSuggestions flag", () => {
            expect(typeof rule.hasSuggestions).toBe("boolean");
          });

          it("should have boolean requiresTypeChecking flag", () => {
            expect(typeof rule.requiresTypeChecking).toBe("boolean");
          });

          it("should have an array for replacedBy", () => {
            expect(Array.isArray(rule.replacedBy)).toBe(true);
          });

          it("should have a valid belongsToSet value", () => {
            expect([null, ...Object.values(sets)]).toContain(
              rule.belongsToSet,
            );
          });

          it("should have a valid docs URL or be empty", () => {
            expect(rule.docs === "" || /^https?:\/\//.test(rule.docs)).toBe(
              true,
            );
          });
        });
      }

      for (const [configName, config] of Object.entries(plugin.configs)) {
        describe(`config: ${configName}`, () => {
          it("should have name matching its key", () => {
            expect(config.name).toBe(configName);
          });

          it("should have a non-empty description", () => {
            expect(config.description).toBeTruthy();
          });

          it("should reference rules that exist in the plugin", () => {
            for (const ruleId of Object.keys(config.rules)) {
              expect(plugin.rules).toHaveProperty(ruleId);
            }
          });
        });
      }
    });
  }
});

describe("relationships", () => {
  const allRuleIds = getAllQualifiedRuleIds();

  it("should have at least one relationship", () => {
    expect(relationships.length).toBeGreaterThan(0);
  });

  for (const [index, rel] of relationships.entries()) {
    describe(`relationship[${index}]: ${rel.rules[0]} <-> ${rel.rules[1]}`, () => {
      it("should have a valid relationship type", () => {
        expect(validRelationshipTypes).toContain(rel.type);
      });

      it("should have exactly two rule references", () => {
        expect(rel.rules).toHaveLength(2);
      });

      it("should use plugin/rule format for rule references", () => {
        for (const ruleId of rel.rules) {
          expect(ruleId).toMatch(/^[\w@-]+\/[\w-]+$/);
        }
      });

      it("should reference existing rules", () => {
        for (const ruleId of rel.rules) {
          expect(allRuleIds).toContain(ruleId);
        }
      });

      it("should have a non-empty description", () => {
        expect(rel.description).toBeTruthy();
      });

      it("should not reference the same rule twice", () => {
        expect(rel.rules[0]).not.toBe(rel.rules[1]);
      });
    });
  }
});
