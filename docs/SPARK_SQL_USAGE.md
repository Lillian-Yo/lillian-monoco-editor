# Apache Spark SQL Language Support

This document provides comprehensive guidance on using the built-in Apache Spark SQL language support available in the Monaco Editor wrapper library.

## Overview

The library includes complete Apache Spark SQL language support with:

- **300+ Keywords**: All SQL and Spark-specific keywords (SELECT, FROM, CACHE, UNCACHE, etc.)
- **20+ Data Types**: Primitive and complex types (INT, STRING, ARRAY, MAP, STRUCT, etc.)
- **200+ Built-in Functions**: Aggregate, string, date/time, math, array, map, window, and more
- **Syntax Highlighting**: Full Monarch tokenizer with proper token classification
- **Intelligent Autocomplete**: Context-aware code completion with function snippets
- **Case-Insensitive**: Matches Spark SQL's case-insensitive nature

## Quick Start

### React

```typescript
import React, { useRef } from 'react';
import { MonacoEditor, registerSparkSQL } from '@monaco-editor-wrapper/react';
import type { MonacoEditorRef } from '@monaco-editor-wrapper/react';

function SparkSQLEditor() {
  const editorRef = useRef<MonacoEditorRef>(null);

  const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
    // Register Spark SQL language
    registerSparkSQL();
  };

  return (
    <MonacoEditor
      value="SELECT * FROM table WHERE id > 100"
      language="spark-sql"
      theme="vs-dark"
      onMount={handleMount}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
      }}
    />
  );
}

export default SparkSQLEditor;
```

### Vue 3

```vue
<template>
  <MonacoEditor
    v-model="code"
    language="spark-sql"
    theme="vs-dark"
    :options="editorOptions"
    @mount="handleMount"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MonacoEditor, registerSparkSQL } from '@monaco-editor-wrapper/vue';
import type * as Monaco from 'monaco-editor';

const code = ref('SELECT * FROM table WHERE id > 100');

const editorOptions = {
  minimap: { enabled: false },
  fontSize: 14,
};

const handleMount = (editor: Monaco.editor.IStandaloneCodeEditor) => {
  // Register Spark SQL language
  registerSparkSQL();
};
</script>
```

## Language Features

### Keywords

The Spark SQL language definition includes comprehensive keyword support:

#### Core SQL Keywords
```sql
SELECT, FROM, WHERE, JOIN, INNER, LEFT, RIGHT, FULL, OUTER, CROSS
GROUP BY, HAVING, ORDER BY, ASC, DESC, LIMIT, OFFSET
UNION, INTERSECT, EXCEPT, DISTINCT, ALL
```

#### DDL Keywords
```sql
CREATE, ALTER, DROP, TRUNCATE, RENAME
TABLE, VIEW, DATABASE, SCHEMA, TEMPORARY, EXTERNAL
IF EXISTS, IF NOT EXISTS, OR REPLACE
```

#### DML Keywords
```sql
INSERT, INTO, VALUES, UPDATE, SET, DELETE, MERGE, OVERWRITE
```

#### Spark-Specific Keywords
```sql
CACHE, LAZY, UNCACHE, CLEAR, REFRESH
DESCRIBE, EXPLAIN, EXTENDED, FORMATTED
SHOW TABLES, SHOW DATABASES, SHOW FUNCTIONS
USE, ANALYZE, COMPUTE STATISTICS
```

#### Window Function Keywords
```sql
OVER, WINDOW, ROWS, RANGE, BETWEEN
UNBOUNDED, PRECEDING, FOLLOWING, CURRENT ROW
```

#### Partitioning & Bucketing
```sql
PARTITIONED BY, CLUSTERED BY, SORTED BY, BUCKETS
```

### Data Types

All Spark SQL data types are supported with syntax highlighting and autocomplete:

#### Numeric Types
```sql
TINYINT, SMALLINT, INT, INTEGER, BIGINT
FLOAT, DOUBLE, DECIMAL, NUMERIC, DEC
```

#### String Types
```sql
STRING, VARCHAR, CHAR, BINARY
```

#### Date/Time Types
```sql
TIMESTAMP, DATE, INTERVAL
```

#### Complex Types
```sql
ARRAY<type>, MAP<keyType, valueType>, STRUCT<field:type, ...>
```

### Built-in Functions

Over 200 built-in functions are included with intelligent autocomplete:

#### Aggregate Functions
```sql
COUNT, SUM, AVG, MIN, MAX, STDDEV, VARIANCE
COLLECT_LIST, COLLECT_SET, PERCENTILE, APPROX_COUNT_DISTINCT
FIRST, LAST, GROUPING_ID
```

#### Window Functions
```sql
ROW_NUMBER, RANK, DENSE_RANK, PERCENT_RANK, NTILE
LAG, LEAD, FIRST_VALUE, LAST_VALUE, NTH_VALUE
```

#### String Functions
```sql
CONCAT, CONCAT_WS, SUBSTRING, TRIM, UPPER, LOWER
LENGTH, REVERSE, REPLACE, SPLIT, REGEXP_REPLACE, REGEXP_EXTRACT
LPAD, RPAD, FORMAT_STRING, INITCAP, SOUNDEX
```

#### Date/Time Functions
```sql
CURRENT_DATE, CURRENT_TIMESTAMP, NOW, UNIX_TIMESTAMP
TO_DATE, TO_TIMESTAMP, DATE_FORMAT, DATE_ADD, DATE_SUB
YEAR, MONTH, DAY, HOUR, MINUTE, SECOND
DATEDIFF, ADD_MONTHS, MONTHS_BETWEEN, NEXT_DAY, LAST_DAY
```

#### Math Functions
```sql
ABS, ROUND, CEIL, FLOOR, POWER, SQRT, EXP, LOG
SIN, COS, TAN, ASIN, ACOS, ATAN, DEGREES, RADIANS
RAND, GREATEST, LEAST, MOD, SIGN
```

#### Array Functions
```sql
ARRAY, ARRAY_CONTAINS, ARRAY_DISTINCT, ARRAY_INTERSECT, ARRAY_UNION
FLATTEN, SEQUENCE, SHUFFLE, SLICE, SORT_ARRAY
EXPLODE, POSEXPLODE, SIZE, ELEMENT_AT
```

#### Map Functions
```sql
MAP, MAP_KEYS, MAP_VALUES, MAP_ENTRIES, MAP_CONCAT
MAP_FROM_ARRAYS, MAP_FROM_ENTRIES, TRANSFORM_KEYS, TRANSFORM_VALUES
```

#### Conditional Functions
```sql
IF, CASE WHEN, COALESCE, NULLIF, NVL, NVL2, IFNULL
```

#### JSON Functions
```sql
GET_JSON_OBJECT, JSON_TUPLE, FROM_JSON, TO_JSON, SCHEMA_OF_JSON
```

## Advanced Usage

### Custom Configuration

If you need to customize the language registration:

```typescript
import {
  registerCustomLanguage,
  createSparkSQLTokensProvider,
  createSparkSQLCompletionProvider,
  SPARK_SQL_LANGUAGE_CONFIG,
} from '@monaco-editor-wrapper/react';

const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
  // Custom language registration
  registerCustomLanguage(
    SPARK_SQL_LANGUAGE_CONFIG,
    createSparkSQLTokensProvider(),
    createSparkSQLCompletionProvider()
  );
};
```

### Accessing Keyword Lists

You can import and use the keyword lists directly:

```typescript
import {
  SPARK_SQL_KEYWORDS,
  SPARK_SQL_TYPES,
  SPARK_SQL_ALL_FUNCTIONS,
  SPARK_SQL_AGGREGATE_FUNCTIONS,
  SPARK_SQL_STRING_FUNCTIONS,
  SPARK_SQL_DATE_FUNCTIONS,
  SPARK_SQL_ARRAY_FUNCTIONS,
} from '@monaco-editor-wrapper/react';

// Use for validation, documentation, or custom features
console.log('Available keywords:', SPARK_SQL_KEYWORDS);
console.log('Available functions:', SPARK_SQL_ALL_FUNCTIONS);
```

### Custom Token Provider

To create a customized token provider based on the Spark SQL one:

```typescript
import {
  createSparkSQLTokensProvider,
  SPARK_SQL_KEYWORDS,
} from '@monaco-editor-wrapper/react';

const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
  const tokensProvider = createSparkSQLTokensProvider();

  // Customize tokenizer rules if needed
  tokensProvider.tokenizer.root.push([
    /\$\{[^}]+\}/, // Add support for variable interpolation
    'variable.interpolation'
  ]);

  // Register with custom tokens
  monaco.languages.setMonarchTokensProvider('spark-sql', tokensProvider);
};
```

### Custom Completion Provider

To extend the completion provider with custom items:

```typescript
import {
  createSparkSQLCompletionProvider,
  monaco,
} from '@monaco-editor-wrapper/react';

const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
  const baseProvider = createSparkSQLCompletionProvider();

  // Create enhanced provider
  const enhancedProvider = {
    provideCompletionItems: (model, position) => {
      const baseResult = baseProvider.provideCompletionItems(
        model,
        position,
        {} as any,
        {} as any
      );

      // Add custom completions (e.g., table names, column names)
      const customSuggestions = [
        {
          label: 'users',
          kind: monaco.languages.CompletionItemKind.Class,
          insertText: 'users',
          detail: 'Table',
          range: {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: 1,
            endColumn: position.column,
          },
        },
      ];

      return {
        suggestions: [
          ...(baseResult?.suggestions || []),
          ...customSuggestions,
        ],
      };
    },
  };

  monaco.languages.registerCompletionItemProvider(
    'spark-sql',
    enhancedProvider
  );
};
```

## Example Queries

Here are some example Spark SQL queries to test the language support:

### Basic Query
```sql
SELECT
  customer_id,
  customer_name,
  COUNT(*) as order_count,
  SUM(total_amount) as total_spent
FROM orders
WHERE order_date >= '2024-01-01'
GROUP BY customer_id, customer_name
HAVING COUNT(*) > 5
ORDER BY total_spent DESC
LIMIT 100;
```

### Complex Query with Window Functions
```sql
SELECT
  employee_id,
  department,
  salary,
  AVG(salary) OVER (PARTITION BY department) as dept_avg_salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) as salary_rank,
  LAG(salary, 1) OVER (ORDER BY hire_date) as previous_salary
FROM employees
WHERE active = TRUE;
```

### Array and Map Operations
```sql
SELECT
  user_id,
  ARRAY_CONTAINS(interests, 'music') as likes_music,
  SIZE(purchase_history) as num_purchases,
  MAP_KEYS(preferences) as preference_keys,
  EXPLODE(tags) as tag
FROM users
WHERE SIZE(interests) > 0;
```

### Cache and Optimization
```sql
-- Cache table for faster queries
CACHE TABLE users_cached AS
SELECT * FROM users WHERE active = TRUE;

-- Show cached tables
SHOW TABLES;

-- Analyze table for statistics
ANALYZE TABLE users COMPUTE STATISTICS;

-- Explain query plan
EXPLAIN EXTENDED
SELECT * FROM users WHERE age > 25;

-- Uncache when done
UNCACHE TABLE users_cached;
```

### Date/Time Operations
```sql
SELECT
  CURRENT_DATE() as today,
  CURRENT_TIMESTAMP() as now,
  DATE_FORMAT(order_date, 'yyyy-MM-dd') as formatted_date,
  DATEDIFF(CURRENT_DATE(), order_date) as days_ago,
  YEAR(order_date) as order_year,
  MONTH(order_date) as order_month
FROM orders
WHERE order_date BETWEEN '2024-01-01' AND '2024-12-31';
```

## File Extensions

The Spark SQL language is associated with these file extensions:
- `.sql` - Standard SQL files
- `.sparksql` - Spark SQL specific files
- `.hql` - Hive QL files (Spark SQL is based on Hive QL)

## Theme Support

The language works with all Monaco themes:
- `vs` - Visual Studio light theme
- `vs-dark` - Visual Studio dark theme
- `hc-black` - High contrast black theme

All token types are properly classified for accurate syntax highlighting across themes.

## Troubleshooting

### Language not working

Make sure to call `registerSparkSQL()` in the `onMount` (React) or `mount` (Vue) callback BEFORE setting the language:

```typescript
const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
  registerSparkSQL(); // Must be called first
};

// Then set language
<MonacoEditor language="spark-sql" ... />
```

### Autocomplete not appearing

Ensure you're triggering autocomplete:
- Type at least one character
- Press `Ctrl+Space` (Windows/Linux) or `Cmd+Space` (macOS)
- Check that the completion provider was registered

### Syntax highlighting not working

Verify:
1. The language is set to `'spark-sql'` (not `'sql'`)
2. The tokens provider was registered successfully
3. The theme you're using supports the token types

## Contributing

To add more functions or keywords:

1. Edit `/packages/core/src/languages/spark-sql.ts`
2. Add keywords to the appropriate array (SPARK_SQL_KEYWORDS, SPARK_SQL_TYPES, etc.)
3. Function names automatically get autocomplete with `()` snippet support
4. Rebuild the packages: `pnpm build`

## References

- [Apache Spark SQL Documentation](https://spark.apache.org/docs/latest/sql-ref.html)
- [Monaco Editor API](https://microsoft.github.io/monaco-editor/api/index.html)
- [Monarch Language Definition](https://microsoft.github.io/monaco-editor/monarch.html)
