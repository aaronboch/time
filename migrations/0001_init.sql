-- Migration number: 0001 	 2026-11-30T18:37:10.804Z

CREATE TABLE entries (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     TEXT    NOT NULL,
  activity    TEXT    NOT NULL,        -- e.g. 'reading', 'listening', 'anki'
  note        TEXT,
  started_at  INTEGER NOT NULL,        -- Unix timestamp in ms
  ended_at    INTEGER,                  -- NULL = timer still running
  paused_at   INTEGER,                 -- Unix timestamp in ms
  paused_for  INTEGER NOT NULL DEFAULT 0,       -- ms
  CHECK (ended_at IS NULL OR ended_at >= started_at)
);

CREATE INDEX idx_entries_user_started ON entries(user_id, started_at);

CREATE TABLE tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    UNIQUE(user_id, name)
);

CREATE TABLE entry_tags (
    entry_id INTEGER NOT NULL,
    tag_id INTEGER NOT NULL,
    PRIMARY KEY(entry_id, tag_id),
    FOREIGN KEY(entry_id) REFERENCES entries(id) ON DELETE CASCADE,
    FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

CREATE INDEX idx_entry_tags_tag ON entry_tags(tag_id);
