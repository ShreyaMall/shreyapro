import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    const dot = document.getElementById('cursor-dot');
    const ringEl = document.getElementById('cursor-ring');

    let ringX = -100, ringY = -100;
    let animFrame;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const animateRing = () => {
      ringX += (pos.x - ringX) * 0.12;
      ringY += (pos.y - ringY) * 0.12;
      setRing({ x: ringX, y: ringY });
      animFrame = requestAnimationFrame(animateRing);
    };

    const onEnter = () => setIsHover(true);
    const onLeave = () => setIsHover(false);

    window.addEventListener('mousemove', onMove);
    document.querySelectorAll('a, button, [role="button"], .hover-cursor').forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    animFrame = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(animFrame);
    };
  }, [pos.x, pos.y]);

  return (
    <>
      <div
        id="cursor-dot"
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        id="cursor-ring"
        className={isHover ? 'hover' : ''}
        style={{ left: ring.x, top: ring.y }}
      />
    </>
  );
}
