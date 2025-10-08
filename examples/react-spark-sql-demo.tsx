import React, { useState, useRef } from 'react';
import { MonacoEditor, MonacoEditorRef, registerSparkSQL } from '@monaco-editor-wrapper/react';

// 注册 Spark SQL 语言（只需注册一次）
let isSparkSQLRegistered = false;
if (!isSparkSQLRegistered) {
  registerSparkSQL();
  isSparkSQLRegistered = true;
}

export default function ReactSparkSQLDemo() {
  const [code, setCode] = useState(`-- Spark SQL 示例查询
SELECT
  user_id,
  user_name,
  COUNT(*) as order_count,
  SUM(amount) as total_amount,
  AVG(amount) as avg_amount,
  MAX(created_at) as last_order_date
FROM orders
WHERE
  status = 'completed'
  AND created_at >= CURRENT_DATE - INTERVAL 30 DAY
GROUP BY user_id, user_name
HAVING COUNT(*) > 5
ORDER BY total_amount DESC
LIMIT 100;

-- 创建临时视图
CREATE OR REPLACE TEMP VIEW high_value_customers AS
SELECT *
FROM (
  SELECT
    *,
    ROW_NUMBER() OVER (PARTITION BY region ORDER BY total_amount DESC) as rank
  FROM customer_summary
)
WHERE rank <= 10;

-- 使用窗口函数
SELECT
  product_id,
  product_name,
  sales_amount,
  RANK() OVER (ORDER BY sales_amount DESC) as sales_rank,
  LAG(sales_amount, 1) OVER (ORDER BY created_at) as prev_sales,
  LEAD(sales_amount, 1) OVER (ORDER BY created_at) as next_sales
FROM product_sales;`);

  const editorRef = useRef<MonacoEditorRef>(null);

  const handleFormat = () => {
    editorRef.current?.editor
      ?.getAction('editor.action.formatDocument')
      ?.run();
  };

  const insertExample = (example: string) => {
    setCode(example);
  };

  const examples = {
    basic: `SELECT * FROM users WHERE age > 18;`,

    aggregation: `SELECT
  department,
  COUNT(*) as employee_count,
  AVG(salary) as avg_salary,
  MAX(salary) as max_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 50000;`,

    window: `SELECT
  employee_name,
  department,
  salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) as dept_rank,
  DENSE_RANK() OVER (ORDER BY salary DESC) as overall_rank
FROM employees;`,

    json: `SELECT
  id,
  GET_JSON_OBJECT(data, '$.name') as name,
  GET_JSON_OBJECT(data, '$.age') as age,
  FROM_JSON(metadata, 'struct<key:string,value:int>') as parsed_meta
FROM json_table;`,

    cache: `-- 缓存表以提升性能
CACHE TABLE customer_data;

-- 查询缓存的表
SELECT * FROM customer_data WHERE region = 'Asia';

-- 取消缓存
UNCACHE TABLE customer_data;`,
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '16px' }}>
        <h2>Spark SQL 在线编辑器</h2>
        <p style={{ color: '#666' }}>
          支持 300+ Spark SQL 关键字和 200+ 内置函数的语法高亮和智能补全
        </p>
      </div>

      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={handleFormat} style={{ padding: '8px 16px' }}>
          格式化 SQL
        </button>

        <select
          onChange={(e) => insertExample(examples[e.target.value as keyof typeof examples])}
          style={{ padding: '8px' }}
        >
          <option value="">选择示例...</option>
          <option value="basic">基础查询</option>
          <option value="aggregation">聚合查询</option>
          <option value="window">窗口函数</option>
          <option value="json">JSON 操作</option>
          <option value="cache">缓存操作</option>
        </select>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
        <MonacoEditor
          ref={editorRef}
          value={code}
          language="spark-sql"
          theme="vs-dark"
          onChange={(value) => setCode(value)}
          height="600px"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            wordWrap: 'on',
          }}
        />
      </div>

      <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#f0f7ff', borderRadius: '4px', border: '1px solid #b3d9ff' }}>
        <strong>💡 提示:</strong>
        <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
          <li>输入 <code>SELECT</code>、<code>FROM</code> 等关键字会自动大写并高亮</li>
          <li>按 <code>Ctrl+Space</code> 可以触发智能补全，查看所有可用函数</li>
          <li>支持的函数类别：聚合、窗口、字符串、日期时间、数学、数组、Map、JSON 等</li>
          <li>支持单行注释 (<code>--</code>) 和多行注释 (<code>/* */</code>)</li>
        </ul>
      </div>

      <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>SQL 统计:</strong>
        <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
          <li>总字符数: {code.length}</li>
          <li>总行数: {code.split('\n').length}</li>
          <li>SELECT 语句数: {(code.match(/\bSELECT\b/gi) || []).length}</li>
          <li>WHERE 子句数: {(code.match(/\bWHERE\b/gi) || []).length}</li>
        </ul>
      </div>
    </div>
  );
}
