import * as monaco from 'monaco-editor';
import type { CustomLanguageConfig, CustomTokensProvider, CustomCompletionProvider } from '../types';

/**
 * Apache Spark SQL Language Definition
 *
 * This module provides comprehensive language support for Apache Spark SQL including:
 * - SQL keywords and control flow statements
 * - Data types and type conversion
 * - Built-in functions (aggregate, string, date/time, array, map, window, etc.)
 * - Spark-specific features (CACHE, UNCACHE, REFRESH, etc.)
 */

// SQL Keywords - Core SQL statements and clauses
export const SPARK_SQL_KEYWORDS = [
  // Query keywords
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS',
  'ON', 'USING', 'AS', 'DISTINCT', 'ALL', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC',
  'LIMIT', 'OFFSET', 'UNION', 'INTERSECT', 'EXCEPT', 'MINUS',

  // DML keywords
  'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'MERGE', 'OVERWRITE',

  // DDL keywords
  'CREATE', 'ALTER', 'DROP', 'TRUNCATE', 'RENAME', 'TABLE', 'VIEW', 'DATABASE', 'SCHEMA',
  'TEMPORARY', 'TEMP', 'EXTERNAL', 'IF', 'EXISTS', 'NOT', 'REPLACE', 'OR',

  // Table and column operations
  'ADD', 'COLUMN', 'COLUMNS', 'CHANGE', 'MODIFY', 'FIRST', 'AFTER', 'PARTITION',
  'PARTITIONED', 'CLUSTERED', 'SORTED', 'BUCKETS', 'SKEWED', 'STORED', 'LOCATION',
  'COMMENT', 'TBLPROPERTIES', 'SERDEPROPERTIES',

  // Data management
  'LOAD', 'DATA', 'LOCAL', 'INPATH', 'EXPORT', 'IMPORT',

  // Transaction keywords
  'BEGIN', 'COMMIT', 'ROLLBACK', 'TRANSACTION', 'START',

  // Constraints
  'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'UNIQUE', 'CHECK', 'CONSTRAINT',
  'NULL', 'DEFAULT',

  // Spark-specific keywords
  'CACHE', 'LAZY', 'UNCACHE', 'CLEAR', 'REFRESH', 'DESCRIBE', 'DESC', 'EXPLAIN',
  'EXTENDED', 'FORMATTED', 'SHOW', 'TABLES', 'DATABASES', 'FUNCTIONS', 'PARTITIONS',
  'USE', 'MSCK', 'REPAIR', 'ANALYZE', 'COMPUTE', 'STATISTICS', 'NOSCAN',

  // Subquery and CTE
  'WITH', 'LATERAL', 'TABLESAMPLE', 'BUCKET', 'OUT', 'OF',

  // Set operations
  'DISTRIBUTE', 'SORT', 'CLUSTER', 'PIVOT', 'UNPIVOT', 'ROLLUP', 'CUBE', 'GROUPING',
  'SETS',

  // Window functions
  'OVER', 'WINDOW', 'ROWS', 'RANGE', 'BETWEEN', 'UNBOUNDED', 'PRECEDING', 'FOLLOWING',
  'CURRENT', 'ROW',

  // File formats and storage
  'STORED', 'AS', 'PARQUET', 'ORC', 'AVRO', 'JSON', 'CSV', 'TEXT', 'SEQUENCEFILE',
  'RCFILE', 'INPUTFORMAT', 'OUTPUTFORMAT', 'SERDE', 'DELIMITED', 'FIELDS', 'TERMINATED',
  'ESCAPED', 'LINES', 'COLLECTION', 'ITEMS', 'KEYS', 'MAP',

  // Index and optimization
  'INDEX', 'INDEXES', 'LOCK', 'UNLOCK', 'COST', 'OPTIMIZE',

  // Logical operators (also defined separately)
  'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE', 'RLIKE', 'REGEXP', 'IS',

  // Misc keywords
  'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'CAST', 'INTERVAL', 'FOR', 'GRANT', 'REVOKE',
  'OPTION', 'OPTIONS', 'UNSET', 'RESET', 'GLOBAL', 'SESSION',
];

// Data Types
export const SPARK_SQL_TYPES = [
  // Numeric types
  'TINYINT', 'SMALLINT', 'INT', 'INTEGER', 'BIGINT', 'FLOAT', 'DOUBLE', 'DECIMAL',
  'NUMERIC', 'DEC',

  // String types
  'STRING', 'VARCHAR', 'CHAR', 'BINARY',

  // Date/Time types
  'TIMESTAMP', 'DATE', 'INTERVAL',

  // Boolean type
  'BOOLEAN',

  // Complex types
  'ARRAY', 'MAP', 'STRUCT', 'UNIONTYPE',

  // Other types
  'VOID', 'BYTES',
];

// Built-in Constants
export const SPARK_SQL_CONSTANTS = [
  'TRUE', 'FALSE', 'NULL', 'UNKNOWN',
];

// Aggregate Functions
export const SPARK_SQL_AGGREGATE_FUNCTIONS = [
  'COUNT', 'SUM', 'AVG', 'MEAN', 'MIN', 'MAX', 'STDDEV', 'STDDEV_POP', 'STDDEV_SAMP',
  'VARIANCE', 'VAR_POP', 'VAR_SAMP', 'COVAR_POP', 'COVAR_SAMP', 'CORR',
  'COLLECT_LIST', 'COLLECT_SET', 'PERCENTILE', 'PERCENTILE_APPROX', 'APPROX_COUNT_DISTINCT',
  'FIRST', 'LAST', 'ANY', 'SOME', 'EVERY', 'BIT_AND', 'BIT_OR', 'BIT_XOR',
  'KURTOSIS', 'SKEWNESS', 'GROUPING_ID',
];

// Window Functions
export const SPARK_SQL_WINDOW_FUNCTIONS = [
  'ROW_NUMBER', 'RANK', 'DENSE_RANK', 'PERCENT_RANK', 'NTILE', 'CUME_DIST',
  'LAG', 'LEAD', 'FIRST_VALUE', 'LAST_VALUE', 'NTH_VALUE',
];

// String Functions
export const SPARK_SQL_STRING_FUNCTIONS = [
  'CONCAT', 'CONCAT_WS', 'SUBSTRING', 'SUBSTR', 'TRIM', 'LTRIM', 'RTRIM', 'UPPER', 'LOWER',
  'UCASE', 'LCASE', 'LENGTH', 'CHAR_LENGTH', 'CHARACTER_LENGTH', 'REVERSE', 'REPEAT',
  'SPACE', 'REPLACE', 'TRANSLATE', 'SPLIT', 'REGEXP_REPLACE', 'REGEXP_EXTRACT',
  'REGEXP_EXTRACT_ALL', 'LOCATE', 'INSTR', 'LPAD', 'RPAD', 'FORMAT_STRING', 'PRINTF',
  'INITCAP', 'SOUNDEX', 'ASCII', 'BASE64', 'UNBASE64', 'ENCODE', 'DECODE',
  'LEVENSHTEIN', 'SENTENCES', 'PARSE_URL',
];

// Date/Time Functions
export const SPARK_SQL_DATE_FUNCTIONS = [
  'CURRENT_DATE', 'CURRENT_TIMESTAMP', 'NOW', 'UNIX_TIMESTAMP', 'FROM_UNIXTIME',
  'TO_DATE', 'TO_TIMESTAMP', 'DATE_FORMAT', 'DATE_ADD', 'DATE_SUB', 'DATEDIFF',
  'ADD_MONTHS', 'MONTHS_BETWEEN', 'NEXT_DAY', 'LAST_DAY', 'TRUNC', 'DATE_TRUNC',
  'YEAR', 'QUARTER', 'MONTH', 'DAYOFMONTH', 'DAY', 'DAYOFWEEK', 'DAYOFYEAR',
  'HOUR', 'MINUTE', 'SECOND', 'WEEKOFYEAR', 'EXTRACT', 'FROM_UTC_TIMESTAMP',
  'TO_UTC_TIMESTAMP', 'TIMESTAMP_SECONDS', 'TIMESTAMP_MILLIS', 'TIMESTAMP_MICROS',
  'WINDOW', 'SESSION_WINDOW', 'MAKE_DATE', 'MAKE_TIMESTAMP', 'MAKE_INTERVAL',
];

// Math Functions
export const SPARK_SQL_MATH_FUNCTIONS = [
  'ABS', 'ACOS', 'ASIN', 'ATAN', 'ATAN2', 'COS', 'SIN', 'TAN', 'COT', 'DEGREES', 'RADIANS',
  'EXP', 'LN', 'LOG', 'LOG10', 'LOG2', 'POWER', 'POW', 'SQRT', 'CBRT',
  'CEIL', 'CEILING', 'FLOOR', 'ROUND', 'BROUND', 'SIGN', 'SIGNUM', 'MOD', 'PMOD',
  'RAND', 'RANDN', 'RANDOM', 'PI', 'E', 'FACTORIAL', 'GREATEST', 'LEAST',
  'HYPOT', 'BIN', 'HEX', 'UNHEX', 'CONV',
];

// Array Functions
export const SPARK_SQL_ARRAY_FUNCTIONS = [
  'ARRAY', 'ARRAY_CONTAINS', 'ARRAY_DISTINCT', 'ARRAY_EXCEPT', 'ARRAY_INTERSECT',
  'ARRAY_JOIN', 'ARRAY_MAX', 'ARRAY_MIN', 'ARRAY_POSITION', 'ARRAY_REMOVE',
  'ARRAY_REPEAT', 'ARRAY_UNION', 'ARRAYS_OVERLAP', 'ARRAYS_ZIP', 'FLATTEN',
  'SEQUENCE', 'SHUFFLE', 'SLICE', 'SORT_ARRAY', 'REVERSE', 'SIZE', 'ELEMENT_AT',
  'CARDINALITY', 'EXPLODE', 'EXPLODE_OUTER', 'POSEXPLODE', 'POSEXPLODE_OUTER',
  'INLINE', 'INLINE_OUTER',
];

// Map Functions
export const SPARK_SQL_MAP_FUNCTIONS = [
  'MAP', 'MAP_KEYS', 'MAP_VALUES', 'MAP_ENTRIES', 'MAP_FROM_ARRAYS', 'MAP_FROM_ENTRIES',
  'MAP_CONCAT', 'ELEMENT_AT', 'CARDINALITY', 'SIZE', 'MAP_FILTER', 'MAP_ZIP_WITH',
  'TRANSFORM_KEYS', 'TRANSFORM_VALUES',
];

// Struct Functions
export const SPARK_SQL_STRUCT_FUNCTIONS = [
  'STRUCT', 'NAMED_STRUCT', 'INLINE', 'INLINE_OUTER',
];

// Conditional Functions
export const SPARK_SQL_CONDITIONAL_FUNCTIONS = [
  'IF', 'COALESCE', 'NULLIF', 'NVL', 'NVL2', 'IFNULL', 'ISNULL', 'ISNOTNULL',
  'NANVL', 'ASSERT_TRUE',
];

// Type Conversion Functions
export const SPARK_SQL_CONVERSION_FUNCTIONS = [
  'CAST', 'TRY_CAST', 'TYPEOF',
];

// JSON Functions
export const SPARK_SQL_JSON_FUNCTIONS = [
  'GET_JSON_OBJECT', 'JSON_TUPLE', 'FROM_JSON', 'TO_JSON', 'SCHEMA_OF_JSON',
];

// XML Functions
export const SPARK_SQL_XML_FUNCTIONS = [
  'XPATH', 'XPATH_BOOLEAN', 'XPATH_DOUBLE', 'XPATH_FLOAT', 'XPATH_INT', 'XPATH_LONG',
  'XPATH_NUMBER', 'XPATH_SHORT', 'XPATH_STRING',
];

// Misc Functions
export const SPARK_SQL_MISC_FUNCTIONS = [
  'HASH', 'MD5', 'SHA', 'SHA1', 'SHA2', 'CRC32', 'UUID', 'MONOTONICALLY_INCREASING_ID',
  'SPARK_PARTITION_ID', 'INPUT_FILE_NAME', 'INPUT_FILE_BLOCK_START', 'INPUT_FILE_BLOCK_LENGTH',
  'VERSION', 'CURRENT_DATABASE', 'CURRENT_USER', 'USER', 'REFLECT', 'JAVA_METHOD',
  'NAMED_STRUCT', 'STACK', 'RAISE_ERROR',
];

// Operators
export const SPARK_SQL_OPERATORS = [
  // Arithmetic operators
  '+', '-', '*', '/', '%',

  // Comparison operators
  '=', '==', '!=', '<>', '<', '>', '<=', '>=', '<=>',

  // Logical operators
  '&&', '||', '!',

  // Bitwise operators
  '&', '|', '^', '~',

  // Other operators
  '.', ',', ';', ':', '::', '[', ']', '(', ')', '{', '}',
];

// Combine all functions into a single array for completion
export const SPARK_SQL_ALL_FUNCTIONS = [
  ...SPARK_SQL_AGGREGATE_FUNCTIONS,
  ...SPARK_SQL_WINDOW_FUNCTIONS,
  ...SPARK_SQL_STRING_FUNCTIONS,
  ...SPARK_SQL_DATE_FUNCTIONS,
  ...SPARK_SQL_MATH_FUNCTIONS,
  ...SPARK_SQL_ARRAY_FUNCTIONS,
  ...SPARK_SQL_MAP_FUNCTIONS,
  ...SPARK_SQL_STRUCT_FUNCTIONS,
  ...SPARK_SQL_CONDITIONAL_FUNCTIONS,
  ...SPARK_SQL_CONVERSION_FUNCTIONS,
  ...SPARK_SQL_JSON_FUNCTIONS,
  ...SPARK_SQL_XML_FUNCTIONS,
  ...SPARK_SQL_MISC_FUNCTIONS,
];

/**
 * Spark SQL Language Configuration
 */
export const SPARK_SQL_LANGUAGE_CONFIG: CustomLanguageConfig = {
  id: 'spark-sql',
  extensions: ['.sql', '.sparksql', '.hql'],
  aliases: ['Spark SQL', 'SparkSQL', 'spark-sql'],
  mimetypes: ['text/x-spark-sql'],
};

/**
 * Create Spark SQL Tokens Provider for Syntax Highlighting
 */
export function createSparkSQLTokensProvider(): CustomTokensProvider {
  // Create case-insensitive keyword patterns
  const keywordPattern = SPARK_SQL_KEYWORDS.map(kw => kw.toLowerCase()).join('|');
  const typePattern = SPARK_SQL_TYPES.map(t => t.toLowerCase()).join('|');
  const constantPattern = SPARK_SQL_CONSTANTS.map(c => c.toLowerCase()).join('|');
  const functionPattern = SPARK_SQL_ALL_FUNCTIONS.map(f => f.toLowerCase()).join('|');

  return {
    defaultToken: '',
    tokenPostfix: '.sql',
    ignoreCase: true,

    brackets: [
      { open: '[', close: ']', token: 'delimiter.square' },
      { open: '(', close: ')', token: 'delimiter.parenthesis' },
      { open: '{', close: '}', token: 'delimiter.curly' },
    ],

    keywords: SPARK_SQL_KEYWORDS.map(kw => kw.toLowerCase()),
    types: SPARK_SQL_TYPES.map(t => t.toLowerCase()),
    constants: SPARK_SQL_CONSTANTS.map(c => c.toLowerCase()),
    functions: SPARK_SQL_ALL_FUNCTIONS.map(f => f.toLowerCase()),

    operators: [
      '=', '>', '<', '!', '~', '?', ':', '==', '<=', '>=', '!=', '<>',
      '&&', '||', '++', '--', '+', '-', '*', '/', '&', '|', '^', '%',
      '<<', '>>', '>>>', '+=', '-=', '*=', '/=', '&=', '|=', '^=', '%=',
      '<<=', '>>=', '>>>=', '<=>'
    ],

    symbols: /[=><!~?:&|+\-*\/\^%]+/,
    escapes: /\\(?:[abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,

    tokenizer: {
      root: [
        // Whitespace
        { include: '@whitespace' },

        // Identifiers and keywords
        [/[a-zA-Z_$][\w$]*/, {
          cases: {
            '@keywords': 'keyword',
            '@types': 'type.identifier',
            '@constants': 'constant',
            '@functions': 'predefined',
            '@default': 'identifier'
          }
        }],

        // Backtick quoted identifiers
        [/`[^`]*`/, 'identifier.quote'],

        // Numbers
        [/\d+\.\d*([eE][\-+]?\d+)?/, 'number.float'],
        [/\.\d+([eE][\-+]?\d+)?/, 'number.float'],
        [/\d+[eE][\-+]?\d+/, 'number.float'],
        [/\d+/, 'number'],

        // Delimiters and operators
        [/[;,.]/, 'delimiter'],
        [/[()]/, '@brackets'],
        [/[{}]/, '@brackets'],
        [/[\[\]]/, '@brackets'],
        [/@symbols/, {
          cases: {
            '@operators': 'operator',
            '@default': ''
          }
        }],

        // Strings
        [/'([^'\\]|\\.)*$/, 'string.invalid'],  // non-terminated string
        [/'/, 'string', '@string_single'],
        [/"([^"\\]|\\.)*$/, 'string.invalid'],  // non-terminated string
        [/"/, 'string', '@string_double'],
      ],

      whitespace: [
        [/[ \t\r\n]+/, ''],
        [/--.*$/, 'comment'],
        [/\/\*/, 'comment', '@comment'],
      ],

      comment: [
        [/[^\/*]+/, 'comment'],
        [/\*\//, 'comment', '@pop'],
        [/[\/*]/, 'comment']
      ],

      string_double: [
        [/[^\\"]+/, 'string'],
        [/@escapes/, 'string.escape'],
        [/\\./, 'string.escape.invalid'],
        [/"/, 'string', '@pop']
      ],

      string_single: [
        [/[^\\']+/, 'string'],
        [/@escapes/, 'string.escape'],
        [/\\./, 'string.escape.invalid'],
        [/'/, 'string', '@pop']
      ],
    },
  } as any;
}

/**
 * Create Spark SQL Completion Provider
 */
export function createSparkSQLCompletionProvider(): CustomCompletionProvider {
  return {
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const suggestions: monaco.languages.CompletionItem[] = [
        // Keywords
        ...SPARK_SQL_KEYWORDS.map((keyword) => ({
          label: keyword,
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: keyword,
          range,
          detail: 'Keyword',
        })),

        // Types
        ...SPARK_SQL_TYPES.map((type) => ({
          label: type,
          kind: monaco.languages.CompletionItemKind.Class,
          insertText: type,
          range,
          detail: 'Data Type',
        })),

        // Constants
        ...SPARK_SQL_CONSTANTS.map((constant) => ({
          label: constant,
          kind: monaco.languages.CompletionItemKind.Constant,
          insertText: constant,
          range,
          detail: 'Constant',
        })),

        // Functions
        ...SPARK_SQL_ALL_FUNCTIONS.map((func) => ({
          label: func,
          kind: monaco.languages.CompletionItemKind.Function,
          insertText: `${func}($1)`,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          range,
          detail: 'Function',
        })),
      ];

      return { suggestions };
    },
  };
}

/**
 * Register Spark SQL Language with Monaco Editor
 *
 * This function registers the complete Spark SQL language definition including:
 * - Language identification and file associations
 * - Syntax highlighting via Monarch tokenizer
 * - Intelligent code completion for keywords, types, and functions
 *
 * @example
 * ```typescript
 * import { registerSparkSQL } from '@monaco-editor-wrapper/core';
 *
 * // Register the language (typically in editor mount callback)
 * registerSparkSQL();
 *
 * // Then set editor language to 'spark-sql'
 * editor.setLanguage('spark-sql');
 * ```
 */
export function registerSparkSQL(): void {
  // Register the language
  monaco.languages.register({
    id: SPARK_SQL_LANGUAGE_CONFIG.id,
    extensions: SPARK_SQL_LANGUAGE_CONFIG.extensions,
    aliases: SPARK_SQL_LANGUAGE_CONFIG.aliases,
    mimetypes: SPARK_SQL_LANGUAGE_CONFIG.mimetypes,
  });

  // Register tokens provider for syntax highlighting
  const tokensProvider = createSparkSQLTokensProvider();
  monaco.languages.setMonarchTokensProvider(SPARK_SQL_LANGUAGE_CONFIG.id, tokensProvider);

  // Register completion provider for code suggestions
  const completionProvider = createSparkSQLCompletionProvider();
  monaco.languages.registerCompletionItemProvider(SPARK_SQL_LANGUAGE_CONFIG.id, completionProvider);
}
