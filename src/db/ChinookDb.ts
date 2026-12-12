import { copyFileSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

const SOURCE = path.resolve(process.cwd(), 'data/Chinook_Sqlite.sqlite');

/** Each test works on its own copy of the database, so writes never leak between tests. */
export class ChinookDb {
  private constructor(private readonly db: DatabaseSync) {}

  static fromCopy(target: string): ChinookDb {
    copyFileSync(SOURCE, target);
    const db = new DatabaseSync(target);
    db.exec('PRAGMA foreign_keys = ON');
    return new ChinookDb(db);
  }

  all<T>(sql: string, ...params: SQLInputValue[]): T[] {
    return this.db.prepare(sql).all(...params) as T[];
  }

  one<T>(sql: string, ...params: SQLInputValue[]): T | undefined {
    return this.db.prepare(sql).get(...params) as T | undefined;
  }

  run(sql: string, ...params: SQLInputValue[]) {
    return this.db.prepare(sql).run(...params);
  }

  exec(sql: string): void {
    this.db.exec(sql);
  }

  close(): void {
    this.db.close();
  }
}
