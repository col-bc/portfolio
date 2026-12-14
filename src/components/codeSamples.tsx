'use client';

import { useHighlightedCode } from '@/hooks/use-highlighted-code';
import codeSampleContent, { type CodeSample } from '@/lib/codeSamples';
import { IconChevronDown } from '@tabler/icons-react';
import { cn } from 'cn';
import React, { useState } from 'react';
import { Button } from './ui/button';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from './ui/code-block';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

function CodeSamplePanel({ sample }: { sample: CodeSample }) {
  const id = React.useId();
  const lines = useHighlightedCode(sample.code, sample.language);
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className="relative w-full overflow-hidden pt-4">
      <p className="mb-4 pb-2 leading-snug text-pretty text-muted-foreground">
        {sample.description}
      </p>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>{sample.title}</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent
          id={id}
          className={cn(
            expanded ? undefined : 'max-h-80 scroll-fade-y overflow-y-hidden'
          )}
          lineNumbers
        >
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
        <CodeBlockFooter className="justify-center">
          <Button
            variant="ghost"
            size="xs"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
          >
            <IconChevronDown className="transition-transform in-aria-expanded:rotate-180" />
            {expanded ? 'Show less' : 'Show more'}
          </Button>
        </CodeBlockFooter>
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
      <TabsList
        variant="default"
        className="h-auto max-w-full justify-start overflow-x-auto overflow-y-hidden rounded-none"
      >
        {Object.entries(codeSampleContent).map(
          ([key, sample]: [string, CodeSample]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="rounded-none! px-6 py-1.5!"
            >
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
