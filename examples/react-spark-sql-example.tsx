import React, { useRef, useState } from 'react';
import { MonacoEditor, registerSparkSQL } from '@monaco-editor-wrapper/react';
import type { MonacoEditorRef } from '@monaco-editor-wrapper/react';
import type * as Monaco from 'monaco-editor';

/**
 * Example: Spark SQL Editor Component for React
 *
 * This example demonstrates how to use the built-in Spark SQL language support
 * with the Monaco Editor wrapper in a React application.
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

export default function SparkSQLEditorExample() {
  const editorRef = useRef<MonacoEditorRef>(null);
  const [code, setCode] = useState<string>(EXAMPLE_QUERY);
  const [language, setLanguage] = useState<string>('spark-sql');
  const [theme, setTheme] = useState<'vs' | 'vs-dark' | 'hc-black'>('vs-dark');

  const handleMount = (editor: Monaco.editor.IStandaloneCodeEditor) => {
    // Register Spark SQL language support
    registerSparkSQL();

    console.log('Spark SQL language registered successfully');
    console.log('Editor mounted with language:', language);

    // Focus the editor
    editor.focus();
  };

  const handleChange = (value: string | undefined) => {
    setCode(value || '');
  };

  const handleFormatCode = () => {
    if (editorRef.current?.editor) {
      // Trigger format document action
      editorRef.current.editor.getAction('editor.action.formatDocument')?.run();
    }
  };

  const handleInsertSnippet = (snippet: string) => {
    const editor = editorRef.current?.editor;
    if (editor) {
      const selection = editor.getSelection();
      if (selection) {
        editor.executeEdits('', [
          {
            range: selection,
            text: snippet,
          },
        ]);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: '20px' }}>
      <h1>Spark SQL Editor Example (React)</h1>

      {/* Toolbar */}
      <div style={{ marginBottom: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={handleFormatCode}>Format Code</button>

        <select value={theme} onChange={(e) => setTheme(e.target.value as any)}>
          <option value="vs">Light Theme</option>
          <option value="vs-dark">Dark Theme</option>
          <option value="hc-black">High Contrast</option>
        </select>

        <select
          onChange={(e) => {
            const snippet = e.target.value;
            if (snippet) {
              handleInsertSnippet(snippet);
              e.target.value = '';
            }
          }}
          defaultValue=""
        >
          <option value="">Insert Snippet...</option>
          <option value="SELECT * FROM table WHERE id = $1">Basic SELECT</option>
          <option value="SELECT\n  col1,\n  col2\nFROM table\nGROUP BY col1\nORDER BY col2;">SELECT with GROUP BY</option>
          <option value="WITH cte AS (\n  SELECT * FROM table\n)\nSELECT * FROM cte;">Common Table Expression</option>
          <option value="ROW_NUMBER() OVER (PARTITION BY col1 ORDER BY col2)">Window Function</option>
          <option value="CACHE TABLE table_name AS\nSELECT * FROM source;">Cache Table</option>
        </select>

        <button
          onClick={() => {
            if (editorRef.current) {
              navigator.clipboard.writeText(editorRef.current.getValue());
              alert('Code copied to clipboard!');
            }
          }}
        >
          Copy Code
        </button>

        <button
          onClick={() => {
            if (editorRef.current) {
              const lineCount = editorRef.current.editor?.getModel()?.getLineCount() || 0;
              const value = editorRef.current.getValue();
              alert(`Lines: ${lineCount}\nCharacters: ${value.length}`);
            }
          }}
        >
          Show Stats
        </button>
      </div>

      {/* Editor */}
      <div style={{ flex: 1, border: '1px solid #ccc', borderRadius: '4px', overflow: 'hidden' }}>
        <MonacoEditor
          ref={editorRef}
          value={code}
          language={language}
          theme={theme}
          onChange={handleChange}
          onMount={handleMount}
          options={{
            fontSize: 14,
            minimap: { enabled: true },
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            folding: true,
            lineDecorationsWidth: 10,
            lineNumbersMinChars: 3,
            renderLineHighlight: 'all',
            scrollbar: {
              vertical: 'auto',
              horizontal: 'auto',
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
          }}
        />
      </div>

      {/* Info Panel */}
      <div style={{ marginTop: '10px', padding: '10px', background: '#f5f5f5', borderRadius: '4px' }}>
        <h3>Features:</h3>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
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
  );
}
