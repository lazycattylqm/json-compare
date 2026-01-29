import React, { useState } from 'react';
import { DiffEditor, Editor } from '@monaco-editor/react';

const JsonCompare = () => {
  const [original, setOriginal] = useState(
    '{"name": "test", "version": "1.0"}',
  );
  const [modified, setModified] = useState(
    '{"name": "test", "version": "1.1", "newField": true}',
  );
  const [isDiffMode, setIsDiffMode] = useState(false);

  // Format JSON function
  const formatJson = (jsonStr: string) => {
    try {
      const obj = JSON.parse(jsonStr);
      return JSON.stringify(obj, null, 2); // Format with standard indentation
    } catch {
      alert('Invalid JSON format, cannot format');
      return jsonStr;
    }
  };

  const handleFormat = () => {
    setOriginal(formatJson(original));
    setModified(formatJson(modified));
  };

  return (
    <div style={{ height: '90vh' }}>
      <div style={{ marginBottom: '10px' }}>
        <button onClick={handleFormat}>✨ Format</button>
        <button onClick={() => setIsDiffMode(!isDiffMode)}>
          {isDiffMode ? '📝 Edit Mode' : '🔍 Enable Diff'}
        </button>
      </div>

      {isDiffMode ? (
        /* Diff mode: automatically highlights differences */
        <DiffEditor
          height="100%"
          language="json"
          original={original}
          modified={modified}
          options={{ renderSideBySide: true, readOnly: false }}
        />
      ) : (
        /* Normal edit mode */
        <div style={{ display: 'flex', height: '100%' }}>
          <div
            style={{ border: '1px solid #555', width: '50%', height: '100%' }}
          >
            <Editor
              height="100%"
              language="json"
              value={original}
              onChange={(val: string | undefined) => setOriginal(val || '')}
              options={{ automaticLayout: true }}
            />
          </div>
          <div
            style={{ border: '1px solid #555', width: '50%', height: '100%' }}
          >
            <Editor
              height="100%"
              language="json"
              value={modified}
              onChange={(val: string | undefined) => setModified(val || '')}
              options={{ automaticLayout: true }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default JsonCompare;
