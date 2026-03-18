'use client';

import { useEffect, useRef, useState } from 'react';

const CANVAS_WIDTH = 720;
const CANVAS_HEIGHT = 420;

export default function HomePage() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lineWidth, setLineWidth] = useState(6);
  const [strokeColor, setStrokeColor] = useState('#111111');
  const [guess, setGuess] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getPoint = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    if ('touches' in event) {
      return {
        x: event.touches[0].clientX - rect.left,
        y: event.touches[0].clientY - rect.top,
      };
    }

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const startDrawing = (event) => {
    event.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getPoint(event);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    setIsDrawing(true);
  };

  const draw = (event) => {
    if (!isDrawing) return;
    event.preventDefault();

    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getPoint(event);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setGuess('');
    setError('');
  };

  const handleGuess = async () => {
    setLoading(true);
    setError('');
    setGuess('');

    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const response = await fetch('/api/guess', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageDataUrl: dataUrl }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || 'AI 猜测失败');
      }

      setGuess(result.guess || '我还没猜出来，你再多画一点。');
    } catch (err) {
      setError(err.message || '请求失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <div className="card">
        <h1>在线你画我猜</h1>
        <p>你来画，Gemini 来猜。只需在画布上作画后点击“让 AI 猜”。</p>

        <div className="toolbar">
          <label>
            颜色
            <input
              type="color"
              value={strokeColor}
              onChange={(e) => setStrokeColor(e.target.value)}
            />
          </label>
          <label>
            粗细
            <input
              type="range"
              min="1"
              max="30"
              value={lineWidth}
              onChange={(e) => setLineWidth(Number(e.target.value))}
            />
          </label>
          <button onClick={clearCanvas}>清空画布</button>
          <button onClick={handleGuess} disabled={loading}>
            {loading ? '猜测中...' : '让 AI 猜'}
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />

        <section className="result">
          <h2>AI 猜测结果</h2>
          {loading && <p>Gemini 正在分析你的画...</p>}
          {!loading && guess && <p>{guess}</p>}
          {!loading && error && <p className="error">{error}</p>}
        </section>
      </div>
    </main>
  );
}
