import React, { useState, useCallback, useRef } from 'react';
import { FourierParams, AnimationMode } from '../types';
import Controls from './Controls';
import Canvas, { CanvasRef } from './Canvas';
import './FourierVisualizer.css';

const DEFAULT_PARAMS: FourierParams = {
  J: 4.3,  // First amplitude
  K: 1.9,  // Second amplitude
  L: 2.2,  // Third amplitude
  a: 5,    // First frequency
  b: -10,  // Second frequency
  c: -17   // Third frequency
};

const FourierVisualizer: React.FC = () => {
  const [params, setParams] = useState<FourierParams>(DEFAULT_PARAMS);
  const [animationMode, setAnimationMode] = useState<AnimationMode>('canvas-rotate');
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSpeed, setCurrentSpeed] = useState<'slow' | 'medium' | 'fast'>('medium');

  const handleParamChange = useCallback((key: keyof FourierParams, value: number) => {
    setParams(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setParams(DEFAULT_PARAMS);
  }, []);
  
  const handleSpeedChange = useCallback((speed: 'slow' | 'medium' | 'fast') => {
    setCurrentSpeed(speed);
  }, []);
  
  const canvasRef = useRef<CanvasRef>(null);
  
  const handleRestart = useCallback(() => {
    // Call the Canvas restart function if available
    if (canvasRef.current?.restartAnimation) {
      canvasRef.current.restartAnimation();
    }
  }, []);

  const handleExport = useCallback(() => {
    const exportData = {
      params,
      animationMode,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fourier-epicycle-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [params, animationMode]);

  return (
    <div className="fourier-visualizer">
      <div className="controls-panel">
                 <Controls
           params={params}
           animationMode={animationMode}
           isPlaying={isPlaying}
           currentSpeed={currentSpeed}
           onParamChange={handleParamChange}
           onAnimationModeChange={setAnimationMode}
           onSpeedChange={handleSpeedChange}
           onPlayPause={() => setIsPlaying(!isPlaying)}
           onRestart={handleRestart}
           onReset={handleReset}
           onExport={handleExport}
         />
      </div>
      <div className="canvas-panel">
                 <Canvas
           ref={canvasRef}
           params={params}
           animationMode={animationMode}
           isPlaying={isPlaying}
           onSpeedChange={handleSpeedChange}
         />
      </div>
    </div>
  );
};

export default FourierVisualizer;
