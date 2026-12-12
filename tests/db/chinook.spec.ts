import { expect, test } from '../../src/fixtures/test';

test('expected tables exist @smoke', async ({ db }) => {
  const tables = db
    .all<{ name: string }>("SELECT name FROM sqlite_master WHERE type = 'table'")
    .map((t) => t.name);
  expect(tables).toEqual(
    expect.arrayContaining(['Artist', 'Album', 'Track', 'Customer', 'Invoice', 'InvoiceLine']),
  );
});

test('key tables have data and expected columns', async ({ db }) => {
  const columns = (table: string) =>
    db.all<{ name: string }>(`PRAGMA table_info(${table})`).map((c) => c.name);

  expect(columns('Album')).toEqual(['AlbumId', 'Title', 'ArtistId']);
  expect(columns('Artist')).toEqual(['ArtistId', 'Name']);
  expect(columns('Customer')).toEqual(expect.arrayContaining(['CustomerId', 'Email']));

  for (const table of ['Album', 'Artist', 'Customer', 'Invoice', 'InvoiceLine']) {
    const row = db.one<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table}`);
    expect(row?.n, `${table} row count`).toBeGreaterThan(0);
  }
});

test('every invoice total matches its line items', async ({ db }) => {
  const mismatches = db.all(`
    SELECT i.InvoiceId FROM Invoice i
    LEFT JOIN InvoiceLine l ON l.InvoiceId = i.InvoiceId
    GROUP BY i.InvoiceId
    HAVING ABS(i.Total - COALESCE(SUM(l.UnitPrice * l.Quantity), 0)) > 0.001`);
  expect(mismatches).toEqual([]);
});

test('there are no orphan albums', async ({ db }) => {
  const orphans = db.all(`
    SELECT al.AlbumId FROM Album al
    LEFT JOIN Artist ar ON ar.ArtistId = al.ArtistId
    WHERE ar.ArtistId IS NULL`);
  expect(orphans).toEqual([]);
});

test('customer emails are unique', async ({ db }) => {
  const duplicates = db.all('SELECT Email FROM Customer GROUP BY Email HAVING COUNT(*) > 1');
  expect(duplicates).toEqual([]);
});

test('insert, update and delete an artist', async ({ db }) => {
  const id = 100_000;
  const find = () => db.one<{ Name: string }>('SELECT Name FROM Artist WHERE ArtistId = ?', id);

  db.run('INSERT INTO Artist (ArtistId, Name) VALUES (?, ?)', id, 'QA Band');
  expect(find()?.Name).toBe('QA Band');

  db.run('UPDATE Artist SET Name = ? WHERE ArtistId = ?', 'QA Band 2', id);
  expect(find()?.Name).toBe('QA Band 2');

  db.run('DELETE FROM Artist WHERE ArtistId = ?', id);
  expect(find()).toBeUndefined();
});

test('foreign key blocks an album without an artist', async ({ db }) => {
  expect(() =>
    db.run("INSERT INTO Album (AlbumId, Title, ArtistId) VALUES (100000, 'Ghost', 999999)"),
  ).toThrow(/FOREIGN KEY/);
});

test('rolled back transaction leaves no data', async ({ db }) => {
  const count = () => db.one<{ n: number }>('SELECT COUNT(*) AS n FROM Artist')!.n;
  const before = count();

  db.exec('BEGIN');
  db.run("INSERT INTO Artist (ArtistId, Name) VALUES (100001, 'Temp')");
  db.exec('ROLLBACK');

  expect(count()).toBe(before);
});
