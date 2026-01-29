import React, { useState } from 'react';
import { DiffEditor, Editor } from '@monaco-editor/react';
import { diff, type Diff } from 'deep-diff';

const JsonCompare = () => {
  const [original, setOriginal] = useState(
    '{"name": "test", "version": "1.0"}',
  );
  const [modified, setModified] = useState(
    '{"name": "test", "version": "1.1", "newField": true}',
  );
  const [isDiffMode, setIsDiffMode] = useState(false);
  const [diffOutput, setDiffOutput] = useState<
    Diff<unknown, unknown>[] | undefined
  >([]);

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

  const handleSemanticDiff = () => {
    try {
      const originalJson = JSON.parse(original);
      const modifiedJson = JSON.parse(modified);
      const differences = diff(originalJson, modifiedJson);
      setDiffOutput(differences);
    } catch {
      alert('Invalid JSON format, cannot perform semantic diff.');
      setDiffOutput([]);
    }
  };

  return (
    <div style={{ height: '90vh' }}>
      <div style={{ marginBottom: '10px' }}>
        <button onClick={handleFormat}>✨ Format</button>
        <button onClick={() => setIsDiffMode(!isDiffMode)}>
          {isDiffMode ? '📝 Edit Mode' : '🔍 Enable Diff'}
        </button>
        <button onClick={handleSemanticDiff}>🔬 Semantic Diff</button>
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
        <div style={{ display: 'flex', height: 'calc(100% - 40px)' }}>
          <div
            style={{
              border: '1px solid #555',
              width: '50%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Editor
              height="70%"
              language="json"
              value={original}
              onChange={(val: string | undefined) => setOriginal(val || '')}
              options={{ automaticLayout: true }}
            />
            <div
              style={{
                height: '30%',
                borderTop: '1px solid #555',
                overflowY: 'auto',
                padding: '10px',
                backgroundColor: '#1e1e1e',
              }}
            >
              <h3>Semantic Diff Output</h3>
              <pre>{JSON.stringify(diffOutput, null, 2)}</pre>
            </div>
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
