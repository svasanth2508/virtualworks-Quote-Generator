# Preventing duplicate quotes

The SQLite table uses `UNIQUE (text, author)` and inserts with `INSERT OR IGNORE`. The database, rather than a separate Python pre-check, enforces uniqueness even when requests overlap.

```sql
UNIQUE (text, author)
```

```python
conn.execute(
    "INSERT OR IGNORE INTO history (text, author) VALUES (?, ?)",
    (quote["text"], quote["author"]),
)
```

The history query sorts newest-first and limits the result to ten rows.
