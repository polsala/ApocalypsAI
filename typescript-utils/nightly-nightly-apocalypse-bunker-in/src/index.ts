export type ItemCategory = 'ration' | 'medical' | 'tool' | 'weapon';

export interface BunkerItem {
  id: string;
  name: string;
  category: ItemCategory;
  quantity: number;
  expirationDays: number;
}

export class BunkerInventory {
  private items: Map<string, BunkerItem> = new Map();

  public addItem(item: BunkerItem): void {
    if (this.items.has(item.id)) {
      const existing = this.items.get(item.id)!;
      existing.quantity += item.quantity;
    } else {
      this.items.set(item.id, { ...item });
    }
  }

  public removeItem(id: string, amount: number): boolean {
    const item = this.items.get(id);
    if (!item || item.quantity < amount) {
      return false;
    }
    item.quantity -= amount;
    if (item.quantity === 0) {
      this.items.delete(id);
    }
    return true;
  }

  public getByCategory(category: ItemCategory): BunkerItem[] {
    return Array.from(this.items.values()).filter(item => item.category === category);
  }

  public getSpoiledItems(thresholdDays: number = 0): BunkerItem[] {
    return Array.from(this.items.values()).filter(item => item.expirationDays <= thresholdDays);
  }

  public audit(): { totalItems: number; categories: Record<ItemCategory, number> } {
    const categories: Record<ItemCategory, number> = { ration: 0, medical: 0, tool: 0, weapon: 0 };
    let totalItems = 0;
    for (const item of this.items.values()) {
      totalItems += item.quantity;
      categories[item.category] = (categories[item.category] || 0) + item.quantity;
    }
    return { totalItems, categories };
  }
}
