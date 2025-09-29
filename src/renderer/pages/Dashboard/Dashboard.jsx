import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  RefreshCw, 
  Zap, 
  Sparkles, 
  MessageSquare,
  Settings
} from 'lucide-react';
import CosmicBackground from '../../components/CosmicBackground/CosmicBackground';
import NeuralNetworkViz from '../../components/NeuralNetworkViz/NeuralNetworkViz';
import FloatingOrbs from '../../components/FloatingOrbs/FloatingOrbs';
import styled from 'styled-components';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: transparent;
  position: relative;
  overflow: hidden;
`;

const GlassCard = styled(motion.div)`
  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  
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

const FeatureCard = styled(GlassCard)`
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(99, 102, 241, 0.6);
    transform: translateY(-4px);
    box-shadow: 
      0 12px 40px rgba(99, 102, 241, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }
`;

const CyberButton = styled(motion.button)`
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border: none;
  border-radius: 12px;
  padding: 16px 32px;
  color: white;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(255, 255, 255, 0.2), 
      transparent
    );
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

export default function Dashboard({ onNavigate }) {
  const [models, setModels] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    checkOllamaConnection();
  }, []);

  const checkOllamaConnection = async () => {
    try {
      const availableModels = await window.electronAPI.ollamaListModels();
      setModels(availableModels);
      setIsConnected(true);
    } catch (error) {
      setIsConnected(false);
    }
  };

  const features = [
    {
      id: 'generate',
      title: 'Code Generation',
      description: 'Generate code from natural language descriptions',
      icon: Sparkles,
      color: '#10b981'
    },
    {
      id: 'explain',
      title: 'Code Explanation',
      description: 'Understand complex code with AI explanations',
      icon: Brain,
      color: '#8b5cf6'
    },
    {
      id: 'refactor',
      title: 'Code Refactoring',
      description: 'Improve and optimize existing code',
      icon: RefreshCw,
      color: '#f59e0b'
    },
    {
      id: 'chat',
      title: 'Neural Chat',
      description: 'Interactive programming conversations',
      icon: MessageSquare,
      color: '#ef4444'
    }
  ];

  return (
    <DashboardContainer>
      <CosmicBackground />
      <FloatingOrbs />
      
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div 
          className="flex justify-between items-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <Code2 size={32} className="text-indigo-400" />
              <motion.div
                className="absolute -inset-2 bg-indigo-500 rounded-full blur-sm opacity-20"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                CodeCraft Studio
              </h1>
              <p className="text-gray-400">AI-Powered Development Environment</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              isConnected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
              {isConnected ? 'Ollama Connected' : 'Ollama Disconnected'}
            </div>
            
            <CyberButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={checkOllamaConnection}
            >
              <RefreshCw size={16} className="mr-2" />
              Refresh
            </CyberButton>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-12 gap-6">
          {/* Features Grid */}
          <div className="col-span-8">
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <FeatureCard
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate(feature.id)}
                    className="h-48 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div 
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${feature.color}20` }}
                        >
                          <feature.icon 
                            size={24} 
                            style={{ color: feature.color }} 
                          />
                        </div>
                        <h3 className="text-xl font-semibold text-white">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-gray-400 text-sm">
                        {feature.description}
                      </p>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        Click to open
                      </span>
                      <Zap size={16} className="text-gray-500" />
                    </div>
                  </FeatureCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Side Panel */}
          <div className="col-span-4 space-y-6">
            {/* Models Panel */}
            <GlassCard>
              <h3 className="text-lg font-semibold text-white mb-4">
                Available Models
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {models.map((model, index) => (
                  <motion.div
                    key={model.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <p className="text-white text-sm font-medium">
                        {model.name}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {(model.size / 1024 / 1024).toFixed(1)} GB
                      </p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Neural Network Visualization */}
            <GlassCard className="h-64">
              <h3 className="text-lg font-semibold text-white mb-4">
                Neural Activity
              </h3>
              <NeuralNetworkViz className="w-full h-40" />
            </GlassCard>
          </div>
        </div>

        {/* Footer Stats */}
        <motion.div 
          className="mt-12 grid grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <GlassCard>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-400 mb-2">
                {models.length}
              </div>
              <div className="text-gray-400 text-sm">AI Models</div>
            </div>
          </GlassCard>
          
          <GlassCard>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-2">
                {isConnected ? 'Online' : 'Offline'}
              </div>
              <div className="text-gray-400 text-sm">Status</div>
            </div>
          </GlassCard>
          
          <GlassCard>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-2">
                24/7
              </div>
              <div className="text-gray-400 text-sm">Availability</div>
            </div>
          </GlassCard>
          
          <GlassCard>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-2">
                v1.0.0
              </div>
              <div className="text-gray-400 text-sm">Version</div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </DashboardContainer>
  );
}
