import { useEffect, useRef } from "react";

/**
 * Signature visual: a small canvas simulation of autonomous agents
 * wandering and forming momentary connections — a nod to Mahnoor's
 * agent-based modeling project, rendered as the hero's centerpiece
 * instead of a generic gradient blob.
 */
export default function AgentNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, dpr;
    let agents = [];
    let animationId;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    function makeAgents(count) {
      agents = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 1.6,
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      // update positions
      for (const a of agents) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;
      }

      // connections between nearby agents
      const linkDist = Math.min(width, height) * 0.22;
      for (let i = 0; i < agents.length; i++) {
        for (let j = i + 1; j < agents.length; j++) {
          const dx = agents[i].x - agents[j].x;
          const dy = agents[i].y - agents[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const alpha = 1 - dist / linkDist;
            ctx.strokeStyle = `rgba(227, 179, 65, ${alpha * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(agents[i].x, agents[i].y);
            ctx.lineTo(agents[j].x, agents[j].y);
            ctx.stroke();
          }
        }
      }

      // agents
      for (const a of agents) {
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(143, 227, 197, 0.85)";
        ctx.fill();
      }

      animationId = requestAnimationFrame(step);
    }

    resize();
    makeAgents(window.innerWidth < 640 ? 22 : 36);

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(step);
    } else {
      step();
      cancelAnimationFrame(animationId);
    }

    const onResize = () => {
      resize();
      makeAgents(window.innerWidth < 640 ? 22 : 36);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-hidden="true"
    />
  );
}
