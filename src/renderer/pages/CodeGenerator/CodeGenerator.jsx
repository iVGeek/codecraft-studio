import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Download, Zap } from 'lucide-react';
import HolographicTerminal from '../../components/HolographicTerminal/HolographicTerminal';
import CyberPanel from '../../components/CyberPanel/CyberPanel';
import styled from 'styled-components';

const GeneratorContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%);
  position: relative;
  overflow: hidden;
`;

const InputArea = styled(motion.textarea)`
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 16px;
  padding: 20px;
  color: white;
  font-size: 16px;
  line-height: 1.6;
  resize: none;
  width: 100%;
  min-height: 120px;
  font-family: 'JetBrains Mono', monospace;
  
  &:focus {
    outline: none;
    border-color: rgba(99, 102, 241, 0.6);
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.2);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }
`;

export default function CodeGenerator({ onBack }) {
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('codellama');
  const [language, setLanguage] = useState('javascript');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const code = await window.electronAPI.ollamaGenerate(
        prompt, 
        selectedModel, 
        { temperature: 0.7 }
      );
      setGeneratedCode(code);
    } catch (error) {
      console.error('Generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedCode) return;
    
    // Implement file save dialog
    const filePath = await window.electronAPI.showSaveDialog({
      filters: [{ name: 'Code Files', extensions: ['js', 'ts', 'py', 'java'] }]
    });
    
    if (filePath) {
      await window.electronAPI.fileSave(filePath, generatedCode);
    }
  };

  return (
    <GeneratorContainer>
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            ← Back
          </motion.button>
          <div className="flex items-center gap-3">
            <Sparkles size={24} className="text-indigo-400" />
            <h1 className="text-3xl font-bold text-white">Code Generation</h1>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Input Panel */}
          <div className="col-span-4">
            <CyberPanel title="GENERATION SETTINGS">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Model
                  </label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full bg-white/10 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="codellama">CodeLlama</option>
                    <option value="deepseek-coder">DeepSeek Coder</option>
                    <option value="starcoder">StarCoder</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-white/10 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Describe what you want to generate
                  </label>
                  <InputArea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Create a React component for a user profile card with dark mode support..."
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>

                <motion.button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className={`w-full py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 ${
                    isGenerating || !prompt.trim()
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600'
                  }`}
                  whileHover={!isGenerating && prompt.trim() ? { scale: 1.02 } : {}}
                  whileTap={!isGenerating && prompt.trim() ? { scale: 0.98 } : {}}
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap size={16} />
                      Generate Code
                    </>
                  )}
                </motion.button>
              </div>
            </CyberPanel>
          </div>

          {/* Output Panel */}
          <div className="col-span-8">
            <CyberPanel 
              title="GENERATED CODE" 
              actions={[
                {
                  icon: Copy,
                  onClick: () => navigator.clipboard.writeText(generatedCode),
                  tooltip: 'Copy Code'
                },
                {
                  icon: Download,
                  onClick: handleSave,
                  tooltip: 'Save File'
                }
              ]}
            >
              <HolographicTerminal
                code={generatedCode}
                language={language}
                readOnly={false}
                onCodeChange={setGeneratedCode}
                showControls={true}
              />
            </CyberPanel>
          </div>
        </div>
      </div>
    </GeneratorContainer>
  );
}
