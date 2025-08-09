'use client';
import React from 'react';
import DiffViewer from 'react-diff-viewer-continued';

export default function Diff({ original, modified }: { original: string; modified: string }) {
  return (
    <div className="h-full overflow-auto">
      <DiffViewer oldValue={original} newValue={modified} useDarkTheme={false} splitView={true} />
    </div>
  );
}
