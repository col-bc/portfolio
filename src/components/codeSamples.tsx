'use client';

import { useHighlightedCode } from '@/hooks/use-highlighted-code';
import codeSampleContent, { type CodeSample } from '@/lib/codeSamples';
import React, { useState } from 'react';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from './ui/code-block';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

// 1. Build a dedicated component for the content that safely calls the hook
function CodeSamplePanel({ sample }: { sample: CodeSample }) {
  const id = React.useId();
  const lines = useHighlightedCode(sample.code, sample.language);

  return (
    <div className="relative w-full overflow-hidden pt-4">
      <p className="mb-4 pb-2 leading-snug text-pretty text-muted-foreground">
        {sample.description}
      </p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>{sample.title}</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent id={id}>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  );
}

function CodeSamples() {
  const sampleKeys = Object.keys(codeSampleContent);
  const [activeTabKey, setActiveTabKey] = useState<string>(sampleKeys[0]);

  return (
    <Tabs
      value={activeTabKey}
      onValueChange={setActiveTabKey}
      className="flex w-full flex-col"
    >
      <TabsList className="h-auto max-w-full justify-start overflow-x-auto overflow-y-hidden">
        {Object.entries(codeSampleContent).map(
          ([key, sample]: [string, CodeSample]) => (
            <TabsTrigger key={key} value={key} className="px-6 py-1.5!">
              <span className="relative z-10">{sample.title}</span>
            </TabsTrigger>
          )
        )}
      </TabsList>

      <CodeSamplePanel sample={codeSampleContent[activeTabKey]} />
    </Tabs>
  );
}

export default CodeSamples;
