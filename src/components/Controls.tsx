import React from 'react';
import { FourierParams, AnimationMode } from '../types';
import './Controls.css';

interface ControlsProps {
  params: FourierParams;
  animationMode: AnimationMode;
  isPlaying: boolean;
  currentSpeed: 'slow' | 'medium' | 'fast';
  onParamChange: (key: keyof FourierParams, value: number) => void;
  onAnimationModeChange: (mode: AnimationMode) => void;
  onSpeedChange: (speed: 'slow' | 'medium' | 'fast') => void;
  onPlayPause: () => void;
  onRestart: () => void;
  onReset: () => void;
  onExport: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  params,
  animationMode,
  isPlaying,
  currentSpeed,
  onParamChange,
  onAnimationModeChange,
  onSpeedChange,
  onPlayPause,
  onRestart,
  onReset,
  onExport
}) => {
  const formatEquation = () => {
    const { J, K, L, a, b, c } = params;
    return `z(t) = ${J}e^(i·${a}π/180·t) + ${K}e^(${b}π/180·t) + ${L}e^(${c}π/180·t)`;
  };

  return (
    <div className="controls">
      <h2>Fourier Epicycle Controls</h2>
      
      <div className="control-group">
        <h3>Amplitudes</h3>
        <div className="slider-container">
          <label htmlFor="J">J (First amplitude):</label>
          <input
            type="range"
            id="J"
            min="0"
            max="10"
            step="0.1"
            value={params.J}
            onChange={(e) => onParamChange('J', parseFloat(e.target.value))}
          />
          <span className="value-display">{params.J}</span>
        </div>
        
        <div className="slider-container">
          <label htmlFor="K">K (Second amplitude):</label>
          <input
            type="range"
            id="K"
            min="0"
            max="10"
            step="0.1"
            value={params.K}
            onChange={(e) => onParamChange('K', parseFloat(e.target.value))}
          />
          <span className="value-display">{params.K}</span>
        </div>
        
        <div className="slider-container">
          <label htmlFor="L">L (Third amplitude):</label>
          <input
            type="range"
            id="L"
            min="0"
            max="10"
            step="0.1"
            value={params.L}
            onChange={(e) => onParamChange('L', parseFloat(e.target.value))}
          />
          <span className="value-display">{params.L}</span>
        </div>
      </div>
      
      <div className="control-group">
        <h3>Frequencies</h3>
        <div className="slider-container">
          <label htmlFor="a">a (First frequency):</label>
          <input
            type="range"
            id="a"
            min="-20"
            max="20"
            step="1"
            value={params.a}
            onChange={(e) => onParamChange('a', parseInt(e.target.value))}
          />
          <span className="value-display">{params.a}</span>
        </div>
        
        <div className="slider-container">
          <label htmlFor="b">b (Second frequency):</label>
          <input
            type="range"
            id="b"
            min="-20"
            max="20"
            step="1"
            value={params.b}
            onChange={(e) => onParamChange('b', parseInt(e.target.value))}
          />
          <span className="value-display">{params.b}</span>
        </div>
        
        <div className="slider-container">
          <label htmlFor="c">c (Third frequency):</label>
          <input
            type="range"
            id="c"
            min="-20"
            max="20"
            step="1"
            value={params.c}
            onChange={(e) => onParamChange('c', parseInt(e.target.value))}
          />
          <span className="value-display">{params.c}</span>
        </div>
      </div>
      
                     <div className="control-group">
          <h3>Animation Mode</h3>
          <div className="toggle-container">
            <label>
              <input
                type="radio"
                name="mode"
                value="canvas-rotate"
                checked={animationMode === 'canvas-rotate'}
                onChange={(e) => onAnimationModeChange(e.target.value as AnimationMode)}
              />
              J still, canvas rotate
            </label>
            <label>
              <input
                type="radio"
                name="mode"
                value="segment-rotate"
                checked={animationMode === 'segment-rotate'}
                onChange={(e) => onAnimationModeChange(e.target.value as AnimationMode)}
              />
              Canvas still, J rotate
            </label>
          </div>
        </div>
       
       <div className="control-group">
         <h3>Completion Behavior</h3>
         <div className="toggle-container">
           <label>
             <input
               type="radio"
               name="completion"
               value="retrace"
               defaultChecked
             />
             Retrace and erase when complete
           </label>
           <label>
             <input
               type="radio"
               name="completion"
               value="stop"
             />
             Stop when complete
           </label>
         </div>
       </div>
       
                <div className="control-group">
           <h3>Animation Speed</h3>
           <div className="toggle-container">
             <label>
               <input
                 type="radio"
                 name="speed"
                 value="slow"
                 checked={currentSpeed === 'slow'}
                 onChange={() => onSpeedChange('slow')}
               />
               🐌 Slow
             </label>
             <label>
               <input
                 type="radio"
                 name="speed"
                 value="medium"
                 checked={currentSpeed === 'medium'}
                 onChange={() => onSpeedChange('medium')}
               />
               🚶 Medium
             </label>
             <label>
               <input
                 type="radio"
                 name="speed"
                 value="fast"
                 checked={currentSpeed === 'fast'}
                 onChange={() => onSpeedChange('fast')}
               />
               🏃 Fast
             </label>
           </div>
         </div>
      
             <div className="control-group">
         <h3>Playback</h3>
         <div className="button-container">
           <button 
             className={`play-pause-btn ${isPlaying ? 'playing' : 'paused'}`}
             onClick={onPlayPause}
           >
             {isPlaying ? '⏸️ Pause' : '▶️ Play'}
           </button>
           <button 
             className="restart-btn"
             onClick={onRestart}
           >
             🔄 Restart
           </button>
         </div>
       </div>
      
      <div className="control-group">
        <h3>Actions</h3>
        <div className="button-container">
          <button className="export-btn" onClick={onExport}>
            📁 Export Config
          </button>
          <button className="reset-btn" onClick={onReset}>
            🔄 Reset to Default
          </button>
        </div>
      </div>
      
      <div className="equation-display">
        <h3>Current Equation:</h3>
        <div className="equation">{formatEquation()}</div>
      </div>
    </div>
  );
};

export default Controls;
