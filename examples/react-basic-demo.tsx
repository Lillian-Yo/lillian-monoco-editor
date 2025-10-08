import React, { useState, useRef } from 'react';
import { MonacoEditor, MonacoEditorRef } from '@monaco-editor-wrapper/react';

export default function ReactBasicDemo() {
  const [code, setCode] = useState(`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// 计算斐波那契数列的前10项
for (let i = 0; i < 10; i++) {
  console.log(\`fibonacci(\${i}) = \${fibonacci(i)}\`);
}`);

  const [language, setLanguage] = useState('javascript');
  const [theme, setTheme] = useState<'vs' | 'vs-dark'>('vs-dark');
  const editorRef = useRef<MonacoEditorRef>(null);

  const handleFormat = () => {
    editorRef.current?.editor
      ?.getAction('editor.action.formatDocument')
      ?.run();
  };

  const handleRun = () => {
    const value = editorRef.current?.getValue();
    console.log('Running code:', value);
    alert('代码已在控制台执行（查看浏览器控制台）');
    try {
      // 注意：eval 仅用于演示，生产环境请使用沙箱
      eval(value || '');
    } catch (error) {
      console.error('执行错误:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
        </select>

        <button
          onClick={() => setTheme(theme === 'vs' ? 'vs-dark' : 'vs')}
          style={{ padding: '8px 16px' }}
        >
          切换主题 ({theme === 'vs' ? '浅色' : '深色'})
        </button>

        <button onClick={handleFormat} style={{ padding: '8px 16px' }}>
          格式化代码
        </button>

        <button onClick={handleRun} style={{ padding: '8px 16px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
          运行代码
        </button>
      </div>

      <div style={{ border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
        <MonacoEditor
          ref={editorRef}
          value={code}
          language={language}
          theme={theme}
          onChange={(value) => setCode(value)}
          height="500px"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>

      <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <strong>统计信息:</strong>
        <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
          <li>字符数: {code.length}</li>
          <li>行数: {code.split('\n').length}</li>
          <li>当前语言: {language}</li>
          <li>当前主题: {theme}</li>
        </ul>
      </div>
    </div>
  );
}
