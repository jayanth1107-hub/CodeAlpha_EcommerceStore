import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "server", "data");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export class DBStore<T extends { id: string }> {
  private filePath: string;

  constructor(collectionName: string, initialData: T[] = []) {
    this.filePath = path.join(DATA_DIR, `${collectionName}.json`);
    if (!fs.existsSync(this.filePath)) {
      this.write(initialData);
    }
  }

  private read(): T[] {
    try {
      if (!fs.existsSync(this.filePath)) {
        return [];
      }
      const data = fs.readFileSync(this.filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading database file at ${this.filePath}:`, error);
      return [];
    }
  }

  private write(data: T[]): void {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), "utf-8");
    } catch (error) {
      console.error(`Error writing database file at ${this.filePath}:`, error);
    }
  }

  async find(filter: Partial<T> = {}): Promise<T[]> {
    const items = this.read();
    return items.filter((item) => {
      for (const key in filter) {
        if (item[key] !== filter[key]) {
          return false;
        }
      }
      return true;
    });
  }

  async findOne(filter: Partial<T>): Promise<T | null> {
    const items = this.read();
    const found = items.find((item) => {
      for (const key in filter) {
        if (item[key] !== filter[key]) {
          return false;
        }
      }
      return true;
    });
    return found || null;
  }

  async findById(id: string): Promise<T | null> {
    const items = this.read();
    const found = items.find((item) => item.id === id);
    return found || null;
  }

  async create(item: Omit<T, "id">): Promise<T> {
    const items = this.read();
    const newItem = {
      ...item,
      id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
    } as unknown as T;
    items.push(newItem);
    this.write(items);
    return newItem;
  }

  async findByIdAndUpdate(id: string, update: Partial<T>): Promise<T | null> {
    const items = this.read();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    items[index] = { ...items[index], ...update };
    this.write(items);
    return items[index];
  }

  async findByIdAndDelete(id: string): Promise<T | null> {
    const items = this.read();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const deleted = items[index];
    items.splice(index, 1);
    this.write(items);
    return deleted;
  }
}
