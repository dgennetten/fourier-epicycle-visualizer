import React, { useRef, useEffect, useCallback, useImperativeHandle, forwardRef } from 'react';
import { FourierParams, AnimationMode, Point } from '../types';
import './Canvas.css';

interface CanvasProps {
  params: FourierParams;
  animationMode: AnimationMode;
  isPlaying: boolean;
  onSpeedChange: (speed: 'slow' | 'medium' | 'fast') => void;
}

export interface CanvasRef {
  restartAnimation: () => void;
}

const Canvas = forwardRef<CanvasRef, CanvasProps>(({ params, animationMode, isPlaying, onSpeedChange }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef<number>(0);
  const pathRef = useRef<Point[]>([]);
  // Animation speed control
  const speedRef = useRef<number>(0.02); // Default medium speed
  
  // Parameter change tracking
  const prevParamsRef = useRef<string>('');
  
  // Cycloid completion tracking
  const isCompleteRef = useRef<boolean>(false);
  const retraceModeRef = useRef<boolean>(false);
  const retraceIndexRef = useRef<number>(0);
  
  // Helper function to find GCD
  const gcd = useCallback((a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  }, []);
  
  // Function to calculate the period of the cycloid
  const calculateCycloidPeriod = useCallback(() => {
    const { a, b, c } = params;
    
    // Find the least common multiple of the periods
    // Each term has period T = 360/|frequency| degrees
    const periods = [
      a !== 0 ? Math.abs(360 / Math.abs(a)) : Infinity,
      b !== 0 ? Math.abs(360 / Math.abs(b)) : Infinity,
      c !== 0 ? Math.abs(360 / Math.abs(c)) : Infinity
    ].filter(p => p !== Infinity);
    
    if (periods.length === 0) return 360; // Default to 360 degrees if no valid periods
    
    // Find LCM of periods
    let lcm = periods[0];
    for (let i = 1; i < periods.length; i++) {
      lcm = (lcm * periods[i]) / gcd(lcm, periods[i]);
    }
    
    return lcm;
  }, [params, gcd]);
  
  // Speed control functions
  const setSpeed = useCallback((speed: 'slow' | 'medium' | 'fast') => {
    switch (speed) {
      case 'slow':
        speedRef.current = 0.01;
        break;
      case 'medium':
        speedRef.current = 0.02;
        break;
      case 'fast':
        speedRef.current = 0.05;
        break;
    }
    onSpeedChange(speed);
  }, [onSpeedChange]);
  
  // Initialize speed when component mounts
  useEffect(() => {
    setSpeed('medium');
  }, [setSpeed]);
  
  // Restart function to reset animation state
  const restartAnimation = useCallback(() => {
    timeRef.current = 0;
    pathRef.current = [];
    isCompleteRef.current = false;
    retraceModeRef.current = false;
    retraceIndexRef.current = 0;
    prevParamsRef.current = '';
    console.log('Animation restarted');
  }, []);

  const drawEpicycles = useCallback((ctx: CanvasRenderingContext2D, center: Point) => {
    const { J, K, L, a, b, c } = params;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const scale = parseFloat(canvas.dataset.scale || '1');
    
    // Force reset path if this is the first frame after parameter change
    if (timeRef.current < 0.1 && pathRef.current.length > 0) {
      pathRef.current = [];
    }
    
    let currentX = center.x;
    let currentY = center.y;
    
    // Draw first epicycle (J term)
    const angle1 = (a * Math.PI / 180) * timeRef.current;
    const dx1 = J * scale * Math.cos(angle1);
    const dy1 = J * scale * Math.sin(angle1);
    
    ctx.strokeStyle = '#4fc3f7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(currentX, currentY, J * scale, 0, 2 * Math.PI);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(currentX, currentY);
    ctx.lineTo(currentX + dx1, currentY + dy1);
    ctx.stroke();
    
    currentX += dx1;
    currentY += dy1;
    
    // Draw second epicycle (K term)
    const angle2 = (b * Math.PI / 180) * timeRef.current;
    const dx2 = K * scale * Math.cos(angle2);
    const dy2 = K * scale * Math.sin(angle2);
    
    ctx.strokeStyle = '#81c784';
    ctx.beginPath();
    ctx.arc(currentX, currentY, K * scale, 0, 2 * Math.PI);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(currentX, currentY);
    ctx.lineTo(currentX + dx2, currentY + dy2);
    ctx.stroke();
    
    currentX += dx2;
    currentY += dy2;
    
    // Draw third epicycle (L term)
    const angle3 = (c * Math.PI / 180) * timeRef.current;
    const dx3 = L * scale * Math.cos(angle3);
    const dy3 = L * scale * Math.sin(angle3);
    
    ctx.strokeStyle = '#ffb74d';
    ctx.beginPath();
    ctx.arc(currentX, currentY, L * scale, 0, 2 * Math.PI);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(currentX, currentY);
    ctx.lineTo(currentX + dx3, currentY + dy3);
    ctx.stroke();
    
    currentX += dx3;
    currentY += dy3;
    
    // Check if point is within reasonable bounds before adding to path
    const maxDistance = Math.max(J, K, L) * scale * 3; // Allow some overflow
    const distanceFromCenter = Math.sqrt((currentX - center.x) ** 2 + (currentY - center.y) ** 2);
    
    if (distanceFromCenter < maxDistance) {
      // Add current position to path only if not in retrace mode
      if (!retraceModeRef.current) {
        pathRef.current.push({ x: currentX, y: currentY });
      }
    }
    
    // Draw path
    if (pathRef.current.length > 1) {
      ctx.strokeStyle = '#f0f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pathRef.current[0].x, pathRef.current[0].y);
      for (let i = 1; i < pathRef.current.length; i++) {
        ctx.lineTo(pathRef.current[i].x, pathRef.current[i].y);
      }
      ctx.stroke();
    }
    
    // Draw final point
    ctx.fillStyle = '#ff5722';
    ctx.beginPath();
    ctx.arc(currentX, currentY, 4, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw center point indicator
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.arc(center.x, center.y, 3, 0, 2 * Math.PI);
    ctx.fill();
  }, [params]);

  const animate = useCallback(() => {
    if (!isPlaying) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Check if parameters have changed
    const currentParams = JSON.stringify(params);
    if (currentParams !== prevParamsRef.current) {
      prevParamsRef.current = currentParams;
      timeRef.current = 0;
      pathRef.current = [];
      isCompleteRef.current = false;
      retraceModeRef.current = false;
      retraceIndexRef.current = 0;
      console.log('Parameters changed in animation, clearing path');
    }
    
    const center = { x: canvas.width / 2, y: canvas.height / 2 };
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background grid for reference
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 0.5;
    const gridSize = 50;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    
    // Apply rotation based on animation mode
    if (animationMode === 'canvas-rotate') {
      // Rotate entire canvas (J segment appears still)
      ctx.save();
      ctx.translate(center.x, center.y);
      ctx.rotate(-(params.a * Math.PI / 180) * timeRef.current);
      ctx.translate(-center.x, -center.y);
    }
    
    // Draw epicycles
    drawEpicycles(ctx, center);
    
    // Restore canvas if rotated
    if (animationMode === 'canvas-rotate') {
      ctx.restore();
    }
    
    // Check if cycloid is complete
    const period = calculateCycloidPeriod();
    const currentCycle = (timeRef.current * 180 / Math.PI) % period;
    
    if (!isCompleteRef.current && currentCycle < 0.1) {
      isCompleteRef.current = true;
      console.log('Cycloid complete! Period:', period, 'seconds');
      
      // Option: Start retrace mode
      retraceModeRef.current = true;
      retraceIndexRef.current = pathRef.current.length - 1;
    }
    
    // Handle retrace mode
    if (retraceModeRef.current && pathRef.current.length > 0) {
      // Slowly remove points from the end to create erasing effect
      if (retraceIndexRef.current > 0 && Math.random() < 0.1) {
        pathRef.current.splice(retraceIndexRef.current, 1);
        retraceIndexRef.current--;
      }
      
      // If retrace is complete, reset
      if (retraceIndexRef.current <= 0) {
        retraceModeRef.current = false;
        isCompleteRef.current = false;
        timeRef.current = 0;
        pathRef.current = [];
        console.log('Retrace complete, starting new cycle');
      }
    }
    
    // Update time
    timeRef.current += speedRef.current;
    
    // Continue animation
    animationRef.current = requestAnimationFrame(animate);
  }, [isPlaying, animationMode, params, drawEpicycles, calculateCycloidPeriod]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    // Set a scale factor to make the visualization larger
    const scale = Math.min(canvas.width, canvas.height) / 30; // Much larger scale for better visibility
    
    // Reset path when resizing
    pathRef.current = [];
    
    // Store scale for use in drawing
    canvas.dataset.scale = scale.toString();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    resizeCanvas();
    
    const handleResize = () => {
      resizeCanvas();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [resizeCanvas]);

  useEffect(() => {
    if (isPlaying) {
      // Start animation immediately
      animate();
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = undefined;
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = undefined;
      }
    };
  }, [isPlaying, animate]);

  // Reset animation when params change
  useEffect(() => {
    timeRef.current = 0;
    pathRef.current = [];
    isCompleteRef.current = false;
    retraceModeRef.current = false;
    retraceIndexRef.current = 0;
    console.log('Parameters changed, resetting animation and path');
  }, [params, animationMode]);
  
  // Expose restart function to parent through ref
  useImperativeHandle(ref, () => ({
    restartAnimation
  }), [restartAnimation]);
  
  // Ensure animation starts when component mounts
  useEffect(() => {
    if (isPlaying) {
      // Small delay to ensure canvas is ready
      setTimeout(() => {
        animate();
      }, 100);
    }
  }, [isPlaying, animate]); // Include dependencies

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        className="fourier-canvas"
        style={{ background: '#111' }}
      />
      {/* Progress indicator */}
              <div className="progress-indicator">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${Math.min(100, Math.max(0, (timeRef.current * 180 / Math.PI / calculateCycloidPeriod()) * 100))}%` 
              }}
            />
          </div>
          <div className="progress-text">
            {Math.round(Math.min(100, Math.max(0, (timeRef.current * 180 / Math.PI / calculateCycloidPeriod()) * 100)))}% Complete
          </div>
          <div className="speed-indicator">
            Speed: {speedRef.current === 0.01 ? '🐌 Slow' : speedRef.current === 0.02 ? '🚶 Medium' : '🏃 Fast'}
          </div>
        </div>
      
      {isCompleteRef.current && (
        <div className="completion-status">
          <div className="status-text">Cycloid Complete!</div>
          <div className="status-subtext">
            {retraceModeRef.current ? 'Retracing...' : 'Starting new cycle...'}
          </div>
          <button 
            className="restart-btn"
            onClick={() => {
              isCompleteRef.current = false;
              retraceModeRef.current = false;
              timeRef.current = 0;
              pathRef.current = [];
            }}
          >
            Restart Now
          </button>
        </div>
      )}
    </div>
  );
});

export default Canvas;
