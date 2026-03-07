import React, { useEffect, useState, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const InspectPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Security State
  const [isUnlocked, setIsUnlocked] = useState(false);
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const strokePath = useRef([]);
  const evaluateTimeout = useRef(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data, error } = await supabase
          .from('contact_messages')
          .select('*')
          .order('createdAt', { ascending: false });

        if (error) throw error;
        setMessages(data || []);
      } catch (err) {
        console.error("Failed to fetch messages", err);
        setError("Failed to load messages. Please ensure valid Supabase credentials are in your .env file.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // Global Keydown Listener for "A"
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isUnlocked && (e.key === 'a' || e.key === 'A')) {
        setIsUnlocked(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isUnlocked]);

  // Canvas Drawing Handlers
  const startDrawing = (e) => {
    isDrawing.current = true;
    if (evaluateTimeout.current) clearTimeout(evaluateTimeout.current);
    
    const { offsetX, offsetY } = e.nativeEvent;
    strokePath.current.push([{ x: offsetX, y: offsetY }]); // New distinct stroke
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    const { offsetX, offsetY } = e.nativeEvent;
    
    // Add point to current stroke
    const currentStroke = strokePath.current[strokePath.current.length - 1];
    currentStroke.push({ x: offsetX, y: offsetY });
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    if (currentStroke.length > 1) {
      const prev = currentStroke[currentStroke.length - 2];
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(offsetX, offsetY);
      ctx.stroke();
    }
  };

  const evaluateDrawing = () => {
    if (strokePath.current.length === 0) return;
    
    // 1. Gather all points
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let hasPoints = false;
    
    strokePath.current.forEach(stroke => {
      stroke.forEach(p => {
        hasPoints = true;
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      });
    });

    if (!hasPoints) return;
    
    const width = maxX - minX;
    const height = maxY - minY;
    
    // Basic threshold - must actually draw something somewhat big
    if (width < 30 || height < 30) {
      clearDrawing();
      return;
    }

    // 2. Render PERFECT TEMPLATE "A" to offscreen 64x64
    const templateCanvas = document.createElement('canvas');
    templateCanvas.width = 64;
    templateCanvas.height = 64;
    const tCtx = templateCanvas.getContext('2d');
    tCtx.fillStyle = 'white';
    tCtx.textBaseline = 'middle';
    tCtx.textAlign = 'center';
    tCtx.font = 'bold 80px sans-serif'; 
    tCtx.fillText('A', 32, 38); // Draw large A filling the box
    const templateData = tCtx.getImageData(0, 0, 64, 64).data;

    // 3. Render USER DRAWING to offscreen 64x64, normalized to bounding box
    const userCanvas = document.createElement('canvas');
    userCanvas.width = 64;
    userCanvas.height = 64;
    const uCtx = userCanvas.getContext('2d');
    uCtx.strokeStyle = 'black'; // Use black for user to check alpha/intensity
    uCtx.lineWidth = 8; // thicker line for forgiveness
    uCtx.lineCap = 'round';
    uCtx.lineJoin = 'round';
    
    // Add small padding to bounding box
    const pad = 10;
    const scaleX = (64 - pad * 2) / width;
    const scaleY = (64 - pad * 2) / height;
    const scale = Math.min(scaleX, scaleY);
    
    const offsetX = 32 - (width * scale) / 2;
    const offsetY = 32 - (height * scale) / 2;

    strokePath.current.forEach(stroke => {
      if (stroke.length < 2) return;
      uCtx.beginPath();
      stroke.forEach((p, i) => {
        const nx = (p.x - minX) * scale + offsetX;
        const ny = (p.y - minY) * scale + offsetY;
        if (i === 0) uCtx.moveTo(nx, ny);
        else uCtx.lineTo(nx, ny);
      });
      uCtx.stroke();
    });
    
    const userData = uCtx.getImageData(0, 0, 64, 64).data;

    // 4. Compare pixels (using Alpha / intensity channel)
    let templatePixels = 0;
    let userPixels = 0;
    let intersection = 0;

    // data array is [R, G, B, A,  R, G, B, A, ...]
    for (let i = 0; i < templateData.length; i += 4) {
      const tAlpha = templateData[i + 3]; // Template draws A in white, so we check Alpha > 0
      const uAlpha = userData[i + 3];     // User draws in black, check Alpha > 0
      
      const isTPixel = tAlpha > 128;
      const isUPixel = uAlpha > 128;
      
      if (isTPixel) templatePixels++;
      if (isUPixel) userPixels++;
      if (isTPixel && isUPixel) intersection++;
    }

    // 5. Math logic: A circle will have many userPixels outside the template. 
    // An unfinished line won't cover enough templatePixels.
    const coverageOfTemplate = intersection / templatePixels; // How much of the perfect A did they draw?
    const accuracyOfUser = intersection / userPixels;         // How much of their drawing was INSIDE the perfect A?

    console.log(`Template Coverage: ${(coverageOfTemplate * 100).toFixed(1)}%`);
    console.log(`User Accuracy: ${(accuracyOfUser * 100).toFixed(1)}%`);

    // The magical threshold (A is a tough shape to draw perfectly with mouse, so 35% is very strict already for both paths simultaneously)
    if (coverageOfTemplate > 0.35 && accuracyOfUser > 0.35) {
      setIsUnlocked(true);
    } else {
      clearDrawing();
    }
  };

  const clearDrawing = () => {
    strokePath.current = [];
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const stopDrawing = () => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    
    // Wait for 1 second of inactivity before evaluating so they can do multi-stroke "A"
    if (evaluateTimeout.current) clearTimeout(evaluateTimeout.current);
    evaluateTimeout.current = setTimeout(() => {
        evaluateDrawing();
    }, 1000);
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-black w-full relative overflow-hidden flex items-center justify-center">
        {/* Invisible Trigger Area */}
        <div className="relative w-64 h-64 z-10">
           <canvas
             ref={canvasRef}
             width={256}
             height={256}
             className="w-full h-full cursor-crosshair absolute top-0 left-0"
             onPointerDown={startDrawing}
             onPointerMove={draw}
             onPointerUp={stopDrawing}
             onPointerOut={stopDrawing}
           />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black py-20 px-6 md:px-20 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">INSPECT</h1>
          <p className="text-muted-foreground text-sm uppercase tracking-widest text-zinc-400">
            System Communications Overview
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="bg-red-950/30 border border-red-500/20 text-red-400 p-6 rounded-sm">
            {error}
          </div>
        ) : messages.length === 0 ? (
          <div className="bg-zinc-900/50 border border-white/20 p-12 text-center text-zinc-500">
            NO COMMUNICATIONS FOUND IN SYSTEM
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {messages.map((msg, index) => (
              <div 
                key={msg.id || index} 
                className="bg-zinc-900/50 border border-white/20 p-6 flex flex-col hover:border-white/40 transition-colors"
              >
                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg truncate pr-4">{msg.senderName}</h3>
                    <span className="text-xs text-zinc-500 shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric', month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <a href={`mailto:${msg.senderEmail}`} className="text-sm text-zinc-400 hover:text-white transition-colors">
                    {msg.senderEmail}
                  </a>
                </div>
                
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-zinc-300 mb-3 uppercase tracking-wider">{msg.subject}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InspectPage;
