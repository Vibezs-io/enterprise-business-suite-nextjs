/**
 * Business Rule Engine
 * Generated with CADIS Intelligence
 */

export interface BusinessRule {
  id: string;
  name: string;
  condition: (data: any) => boolean;
  action: (data: any) => any;
}

export class BusinessRuleEngine {
  private rules: Map<string, BusinessRule> = new Map();

  async validateData(data: any): Promise<{valid: boolean, errors: string[]}> {
    const errors: string[] = [];
    
    for (const rule of this.rules.values()) {
      if (!rule.condition(data)) {
        errors.push(`Validation failed: ${rule.name}`);
      }
    }

    return { valid: errors.length === 0, errors };
  }

  addRule(rule: BusinessRule): void {
    this.rules.set(rule.id, rule);
  }
}
