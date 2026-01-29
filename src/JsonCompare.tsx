import React, { useState } from 'react';
import { DiffEditor, Editor } from '@monaco-editor/react';
import { diff, type Diff } from 'datum-merge';

const JsonCompare = () => {
  const [original, setOriginal] = useState(
    '{"name": "test", "version": "1.0"}',
  );
  const [modified, setModified] = useState(
    '{"name": "test", "version": "1.1", "newField": true}',
  );
  const [isDiffMode, setIsDiffMode] = useState(false);
  const [diffOutput, setDiffOutput] = useState<
    readonly Diff<unknown, unknown>[] | undefined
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

  const renderDiff = (diffs: readonly Diff<unknown, unknown>[] | undefined) => {
    if (!diffs) {
      return 'No differences found.';
    }
    return diffs
      .map((d, index) => {
        const path = d.path ? d.path.join('.') : 'root';
        switch (d.kind) {
          case 'N':
            return `${index + 1}. ADDED: at ${path} - ${JSON.stringify(d.rhs)}`;
          case 'D':
            return `${index + 1}. DELETED: at ${path} - ${JSON.stringify(
              d.lhs,
            )}`;
          case 'E':
            return `${index + 1}. EDITED: at ${path} - from ${JSON.stringify(
              d.lhs,
            )} to ${JSON.stringify(d.rhs)}`;
          case 'A':
            return `${index + 1}. ARRAY CHANGE: at ${path} - ${d.item.kind}`;
          default:
            return `${index + 1}. UNKNOWN CHANGE: ${JSON.stringify(d)}`;
        }
      })
      .join('\n');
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
            <div style={{ padding: '5px', textAlign: 'center' }}>
              Original
            </div>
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
                backgroundColor: '#2a2a2a',
                color: '#d4d4d4',
                fontFamily: 'monospace',
              }}
            >
              <h3>Semantic Diff Output</h3>
              <pre>{renderDiff(diffOutput)}</pre>
            </div>
          </div>
          <div
            style={{
              border: '1px solid #555',
              width: '50%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ padding: '5px', textAlign: 'center' }}>
              To be compared
            </div>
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
