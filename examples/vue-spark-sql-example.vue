<template>
  <div class="spark-sql-editor-container">
    <h1>Spark SQL Editor Example (Vue 3)</h1>

    <!-- Toolbar -->
    <div class="toolbar">
      <button @click="handleFormatCode">Format Code</button>

      <select v-model="theme">
        <option value="vs">Light Theme</option>
        <option value="vs-dark">Dark Theme</option>
        <option value="hc-black">High Contrast</option>
      </select>

      <select @change="handleInsertSnippet" v-model="selectedSnippet">
        <option value="">Insert Snippet...</option>
        <option value="SELECT * FROM table WHERE id = $1">Basic SELECT</option>
        <option value="SELECT&#10;  col1,&#10;  col2&#10;FROM table&#10;GROUP BY col1&#10;ORDER BY col2;">
          SELECT with GROUP BY
        </option>
        <option value="WITH cte AS (&#10;  SELECT * FROM table&#10;)&#10;SELECT * FROM cte;">
          Common Table Expression
        </option>
        <option value="ROW_NUMBER() OVER (PARTITION BY col1 ORDER BY col2)">Window Function</option>
        <option value="CACHE TABLE table_name AS&#10;SELECT * FROM source;">Cache Table</option>
      </select>

      <button @click="handleCopyCode">Copy Code</button>
      <button @click="handleShowStats">Show Stats</button>
    </div>

    <!-- Editor -->
    <div class="editor-wrapper">
      <MonacoEditor
        ref="editorRef"
        v-model="code"
        :language="language"
        :theme="theme"
        :options="editorOptions"
        @mount="handleMount"
      />
    </div>

    <!-- Info Panel -->
    <div class="info-panel">
      <h3>Features:</h3>
      <ul>
        <li>Complete Spark SQL syntax highlighting</li>
        <li>300+ keywords and operators</li>
        <li>200+ built-in functions with autocomplete (try typing SELECT, COUNT, DATE_FORMAT, etc.)</li>
        <li>Press Ctrl+Space (or Cmd+Space on Mac) for autocomplete suggestions</li>
        <li>All functions include () snippet support for easy insertion</li>
        <li>Case-insensitive keyword matching</li>
        <li>Support for comments (-- single line, /* multi-line */)</li>
        <li>String literals with escape sequences</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MonacoEditor, registerSparkSQL } from '@monaco-editor-wrapper/vue';
import type * as Monaco from 'monaco-editor';

/**
 * Example: Spark SQL Editor Component for Vue 3
 *
 * This example demonstrates how to use the built-in Spark SQL language support
 * with the Monaco Editor wrapper in a Vue 3 application.
 */

const EXAMPLE_QUERY = `-- Apache Spark SQL Example Query
-- This demonstrates various Spark SQL features with syntax highlighting and autocomplete

-- Cache table for performance
CACHE TABLE active_users AS
SELECT * FROM users WHERE active = TRUE;

-- Complex query with multiple features
WITH customer_stats AS (
  SELECT
    customer_id,
    customer_name,
    department,
    COUNT(*) as order_count,
    SUM(total_amount) as total_spent,
    AVG(total_amount) as avg_order_value,
    MAX(order_date) as last_order_date,
    COLLECT_LIST(product_id) as purchased_products
  FROM orders
  WHERE order_date >= DATE_SUB(CURRENT_DATE(), 365)
    AND status IN ('completed', 'shipped')
  GROUP BY customer_id, customer_name, department
  HAVING COUNT(*) > 3
),
ranked_customers AS (
  SELECT
    *,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY total_spent DESC) as dept_rank,
    PERCENT_RANK() OVER (ORDER BY total_spent) as spending_percentile,
    LAG(total_spent, 1) OVER (PARTITION BY department ORDER BY total_spent DESC) as next_customer_spent
  FROM customer_stats
)
SELECT
  customer_id,
  customer_name,
  department,
  order_count,
  ROUND(total_spent, 2) as total_spent,
  ROUND(avg_order_value, 2) as avg_order_value,
  DATE_FORMAT(last_order_date, 'yyyy-MM-dd') as last_order,
  SIZE(purchased_products) as unique_products,
  dept_rank,
  ROUND(spending_percentile * 100, 2) as spending_percentile_pct,
  CASE
    WHEN dept_rank <= 10 THEN 'Top 10'
    WHEN dept_rank <= 50 THEN 'Top 50'
    ELSE 'Other'
  END as customer_tier
FROM ranked_customers
WHERE dept_rank <= 100
ORDER BY department, dept_rank;

-- Show execution plan
EXPLAIN EXTENDED
SELECT * FROM ranked_customers;

-- Uncache when done
UNCACHE TABLE active_users;
`;

const editorRef = ref<any>(null);
const code = ref<string>(EXAMPLE_QUERY);
const language = ref<string>('spark-sql');
const theme = ref<'vs' | 'vs-dark' | 'hc-black'>('vs-dark');
const selectedSnippet = ref<string>('');

const editorOptions = {
  fontSize: 14,
  minimap: { enabled: true },
  lineNumbers: 'on' as const,
  roundedSelection: false,
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 2,
  wordWrap: 'on' as const,
  folding: true,
  lineDecorationsWidth: 10,
  lineNumbersMinChars: 3,
  renderLineHighlight: 'all' as const,
  scrollbar: {
    vertical: 'auto' as const,
    horizontal: 'auto' as const,
  },
  suggestOnTriggerCharacters: true,
  quickSuggestions: {
    other: true,
    comments: false,
    strings: false,
  },
  parameterHints: {
    enabled: true,
  },
};

const handleMount = (editor: Monaco.editor.IStandaloneCodeEditor) => {
  // Register Spark SQL language support
  registerSparkSQL();

  console.log('Spark SQL language registered successfully');
  console.log('Editor mounted with language:', language.value);

  // Focus the editor
  editor.focus();
};

const handleFormatCode = () => {
  if (editorRef.value?.editor) {
    // Trigger format document action
    editorRef.value.editor.getAction('editor.action.formatDocument')?.run();
  }
};

const handleInsertSnippet = () => {
  const snippet = selectedSnippet.value;
  if (snippet && editorRef.value?.editor) {
    const editor = editorRef.value.editor;
    const selection = editor.getSelection();
    if (selection) {
      editor.executeEdits('', [
        {
          range: selection,
          text: snippet,
        },
      ]);
    }
    selectedSnippet.value = '';
  }
};

const handleCopyCode = async () => {
  if (editorRef.value) {
    try {
      await navigator.clipboard.writeText(editorRef.value.getValue());
      alert('Code copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  }
};

const handleShowStats = () => {
  if (editorRef.value?.editor) {
    const lineCount = editorRef.value.editor.getModel()?.getLineCount() || 0;
    const value = editorRef.value.getValue();
    alert(`Lines: ${lineCount}\nCharacters: ${value.length}`);
  }
};
</script>

<style scoped>
.spark-sql-editor-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 20px;
}

h1 {
  margin: 0 0 20px 0;
}

.toolbar {
  margin-bottom: 10px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.toolbar button,
.toolbar select {
  padding: 8px 16px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  cursor: pointer;
}

.toolbar button:hover {
  background: #f5f5f5;
}

.editor-wrapper {
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 4px;
  overflow: hidden;
}

.info-panel {
  margin-top: 10px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
}

.info-panel h3 {
  margin: 0 0 10px 0;
}

.info-panel ul {
  margin: 0;
  padding-left: 20px;
}

.info-panel li {
  margin-bottom: 5px;
}
</style>
