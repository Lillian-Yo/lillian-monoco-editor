import * as monaco from 'monaco-editor';

export { monaco };
export { EditorManager } from './editor-manager';
export { setupWorkers, getCDNWorkerConfig } from './worker-loader';
export {
  registerCustomLanguage,
  createKeywordCompletionProvider,
  createSimpleTokensProvider,
} from './language-provider';
export type {
  EditorOptions,
  CustomLanguageConfig,
  CustomTokensProvider,
  CustomCompletionProvider,
  WorkerConfig,
} from './types';

// Spark SQL Language Support
export {
  registerSparkSQL,
  createSparkSQLTokensProvider,
  createSparkSQLCompletionProvider,
  SPARK_SQL_LANGUAGE_CONFIG,
  SPARK_SQL_KEYWORDS,
  SPARK_SQL_TYPES,
  SPARK_SQL_CONSTANTS,
  SPARK_SQL_ALL_FUNCTIONS,
  SPARK_SQL_AGGREGATE_FUNCTIONS,
  SPARK_SQL_WINDOW_FUNCTIONS,
  SPARK_SQL_STRING_FUNCTIONS,
  SPARK_SQL_DATE_FUNCTIONS,
  SPARK_SQL_MATH_FUNCTIONS,
  SPARK_SQL_ARRAY_FUNCTIONS,
  SPARK_SQL_MAP_FUNCTIONS,
  SPARK_SQL_STRUCT_FUNCTIONS,
  SPARK_SQL_CONDITIONAL_FUNCTIONS,
  SPARK_SQL_CONVERSION_FUNCTIONS,
  SPARK_SQL_JSON_FUNCTIONS,
  SPARK_SQL_XML_FUNCTIONS,
  SPARK_SQL_MISC_FUNCTIONS,
  SPARK_SQL_OPERATORS,
} from './languages/spark-sql';
