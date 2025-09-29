import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Sparkles, Copy, Play, Zap } from 'lucide-react';
import Editor from '@monaco-editor/react';
import styled from 'styled-components';

const TerminalContainer = styled(motion.div)`
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 16px;
  box-shadow: 
    0 0 80px rgba(99, 102, 241, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  overflow: hidden;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(99, 102, 241, 0.6), 
      transparent
    );
  }
`;

const TerminalHeader = styled.div`
  background: linear-gradient(90deg, 
    rgba(99, 102, 241, 0.1), 
    rgba(168, 85, 247, 0.1)
  );
  padding: 12px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TerminalContent = styled.div`
  position: relative;
  height: 400px;
`;

const ControlButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 8px 16px;
  color: white;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(99, 102, 241, 0.3);
    border-color: rgba(99, 102, 241, 0.6);
  }
`;

export default function HolographicTerminal({ 
  code, 
  onCodeChange, 
  language = 'javascript',
  readOnly = false,
  showControls = true 
}) {
  const editorRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;
  }

  const handleCopyCode = async () => {
    if (code) {
      await navigator.clipboard.writeText(code);
      // You can add a toast notification here
    }
  };

  return (
    <TerminalContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <TerminalHeader>
        <div className="flex items-center gap-3">
          <Code2 size={16} className="text-indigo-400" />
          <span className="text-white font-semibold">HOLOGRAPHIC EDITOR</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
        
        {showControls && (
          <div className="flex gap-2">
            <ControlButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyCode}
            >
              <Copy size={14} />
              Copy
            </ControlButton>
            
            <ControlButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {/* Execute code */}}
            >
              <Play size={14} />
              Run
            </ControlButton>
          </div>
        )}
      </TerminalHeader>

      <TerminalContent>
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={onCodeChange}
          onMount={handleEditorDidMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineHeight: 1.5,
            fontFamily: 'JetBrains Mono, Menlo, Monaco, monospace',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            readOnly: readOnly,
            glyphMargin: false,
            folding: false,
            lineNumbers: 'on',
            scrollbar: {
              vertical: 'visible',
              horizontal: 'visible',
              useShadows: false
            }
          }}
        />
        
        {/* Animated border effect */}
        <div className="absolute inset-0 pointer-events-none border-2 border-transparent bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-[16px]"></div>
      </TerminalContent>
    </TerminalContainer>
  );
}
