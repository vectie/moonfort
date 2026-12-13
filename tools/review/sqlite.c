// Narrow SQLite ABI bridge. The MoonBit caller owns the read policy.
// All text and blob results are copied before the next SQLite step.
#include <moonbit.h>
#include <sqlite3.h>
#include <string.h>

typedef int32_t (*authorizer)(void *, int32_t, moonbit_bytes_t, moonbit_bytes_t, int32_t, int32_t);
typedef struct {
  sqlite3 *db;
  sqlite3_stmt *statement;
  void *policy;
  authorizer check;
  int remaining;
} Reader;

static moonbit_bytes_t copy(const void *s, int len) {
  moonbit_bytes_t bytes = moonbit_make_bytes(len, 0);
  if (len) memcpy(bytes, s, len);
  return bytes;
}
static moonbit_bytes_t string_bytes(const char *s) {
  return copy(s, s ? (int)strlen(s) : 0);
}
MOONBIT_FFI_EXPORT moonbit_bytes_t fort_sql_version(void) {
  return string_bytes(sqlite3_libversion());
}
static void release_reader(void *value) {
  Reader *r = value;
  if (r->statement) sqlite3_finalize(r->statement);
  if (r->db) sqlite3_close_v2(r->db);
  if (r->policy) moonbit_decref(r->policy);
  memset(r, 0, sizeof *r);
}
MOONBIT_FFI_EXPORT void fort_sql_close(Reader *r) { release_reader(r); }
MOONBIT_FFI_EXPORT Reader *fort_sql_open(void) {
  Reader *r = moonbit_make_external_object(release_reader, sizeof *r);
  memset(r, 0, sizeof *r);
  if (sqlite3_libversion_number() >= 3037000 &&
      sqlite3_open_v2(":memory:", &r->db, SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE |
                      SQLITE_OPEN_MEMORY | SQLITE_OPEN_PRIVATECACHE, NULL) != SQLITE_OK)
    release_reader(r);
  return r;
}
MOONBIT_FFI_EXPORT int32_t fort_sql_start(Reader *r, moonbit_bytes_t bytes, int32_t csv) {
  if (!r->db) return 0;
  if (csv) return 1;
  int n = Moonbit_array_length(bytes);
  unsigned char *data = sqlite3_malloc64(n);
  if (!data) return 0;
  memcpy(data, bytes, n);
  return sqlite3_deserialize(r->db, "main", data, n, n,
    SQLITE_DESERIALIZE_READONLY | SQLITE_DESERIALIZE_FREEONCLOSE) == SQLITE_OK;
}
static int progress(void *ctx) {
  return --((Reader *)ctx)->remaining <= 0;
}
static int authorize(void *ctx, int action, const char *a, const char *b,
                     const char *db, const char *origin) {
  Reader *r = ctx;
  if (!r->policy || !r->check) return SQLITE_DENY;
  // The callback consumes its arguments. The reader keeps the original
  // policy alive through prepare, step and any implicit reprepare.
  moonbit_incref(r->policy);
  return r->check(r->policy, action, string_bytes(a), string_bytes(b),
      db == NULL ? 0 : !strcmp(db, "main") ? 1 : 2, origin == NULL)
      ? SQLITE_OK : SQLITE_DENY;
}
MOONBIT_FFI_EXPORT int32_t fort_sql_guard(Reader *r, authorizer check, void *policy) {
  r->check = check;
  r->policy = policy;
  sqlite3 *db = r->db;
  if (sqlite3_exec(db, "PRAGMA query_only=ON; PRAGMA trusted_schema=OFF; PRAGMA temp_store=MEMORY",
                   NULL, NULL, NULL) != SQLITE_OK) return 0;
  if (!sqlite3_compileoption_used("OMIT_LOAD_EXTENSION") && sqlite3_db_config(db, SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION, 0, NULL) != SQLITE_OK)
    return 0;
  sqlite3_limit(db, SQLITE_LIMIT_LENGTH, 1048576);
  sqlite3_limit(db, SQLITE_LIMIT_SQL_LENGTH, 65536);
  sqlite3_limit(db, SQLITE_LIMIT_COLUMN, 256);
  sqlite3_limit(db, SQLITE_LIMIT_ATTACHED, 0);
  r->remaining = 5000;
  sqlite3_progress_handler(db, 1000, progress, r);
  return sqlite3_set_authorizer(db, authorize, r) == SQLITE_OK;
}
MOONBIT_FFI_EXPORT moonbit_bytes_t fort_sql_error(Reader *r) {
  return string_bytes(sqlite3_errmsg(r->db));
}
MOONBIT_FFI_EXPORT void fort_sql_end(Reader *r) {
  sqlite3_finalize(r->statement);
  r->statement = NULL;
}
MOONBIT_FFI_EXPORT int32_t fort_sql_prepare(Reader *r, moonbit_bytes_t sql, int32_t count) {
  const char *tail = NULL;
  const char *end = (const char *)sql + Moonbit_array_length(sql);
  if (sqlite3_prepare_v2(r->db, (const char *)sql, Moonbit_array_length(sql), &r->statement, &tail) != SQLITE_OK ||
      !r->statement) return 0;
  if (sqlite3_bind_parameter_count(r->statement) != count) return -1;
  if (r->policy && !sqlite3_stmt_readonly(r->statement)) return -2;
  if (tail < end) {
    sqlite3_stmt *extra = NULL;
    int rc = sqlite3_prepare_v2(r->db, tail, (int)(end - tail), &extra, NULL);
    if (extra) { sqlite3_finalize(extra); return -3; }
    if (rc != SQLITE_OK) return -3;
  }
  return 1;
}
MOONBIT_FFI_EXPORT int32_t fort_sql_bind(Reader *r, int32_t index, int32_t kind,
        int64_t integer, double real, moonbit_bytes_t data) {
  sqlite3_stmt *stmt = r->statement;
  switch (kind) {
    case SQLITE_INTEGER: return sqlite3_bind_int64(stmt, index, integer);
    case SQLITE_FLOAT: return sqlite3_bind_double(stmt, index, real);
    case SQLITE_TEXT: return sqlite3_bind_text(stmt, index, (const char *)data, Moonbit_array_length(data), SQLITE_TRANSIENT);
    case SQLITE_BLOB: return sqlite3_bind_blob(stmt, index, data, Moonbit_array_length(data), SQLITE_TRANSIENT);
    case SQLITE_NULL: return sqlite3_bind_null(stmt, index);
    default: return SQLITE_MISMATCH;
  }
}
MOONBIT_FFI_EXPORT int32_t fort_sql_step(Reader *r) { return sqlite3_step(r->statement); }
MOONBIT_FFI_EXPORT int32_t fort_sql_reset(Reader *r) { return sqlite3_reset(r->statement); }
MOONBIT_FFI_EXPORT int32_t fort_sql_count(Reader *r) { return sqlite3_column_count(r->statement); }
MOONBIT_FFI_EXPORT moonbit_bytes_t fort_sql_name(Reader *r, int32_t i) {
  return string_bytes(sqlite3_column_name(r->statement, i));
}
MOONBIT_FFI_EXPORT int32_t fort_sql_type(Reader *r, int32_t i) { return sqlite3_column_type(r->statement, i); }
MOONBIT_FFI_EXPORT int64_t fort_sql_int(Reader *r, int32_t i) { return sqlite3_column_int64(r->statement, i); }
MOONBIT_FFI_EXPORT double fort_sql_real(Reader *r, int32_t i) { return sqlite3_column_double(r->statement, i); }
MOONBIT_FFI_EXPORT moonbit_bytes_t fort_sql_bytes(Reader *r, int32_t i, int32_t blob) {
  const void *src = blob ? sqlite3_column_blob(r->statement,i) : sqlite3_column_text(r->statement,i);
  return copy(src, sqlite3_column_bytes(r->statement,i));
}
