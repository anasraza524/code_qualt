'use client';
import React from 'react';
import MonacoEditor from '@monaco-editor/react';

type Props = {
  value: string;
  onChange: (val: string) => void;
  language?: string;
};

export default function CodeEditor({ value, onChange, language = 'javascript' }: Props) {
  return (
    <MonacoEditor
      theme="vs-light"
      defaultLanguage={language}
      value={value}
      onChange={(v) => onChange(v || '')}
      options={{
        fontSize: 13,
        minimap: { enabled: false },
        tabSize: 2,
        wordWrap: 'on',
        automaticLayout: true
      }}
    />
  );
}
