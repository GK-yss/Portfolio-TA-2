"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface SceneBackgroundProps {
  sceneUrl: string;
  title?: string;
  priority?: boolean;
}

export default function SplineBackground({ sceneUrl, title = "3D Scene", priority = false }: SceneBackgroundProps) {
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (priority || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200% 0px", // Load when within 2 screens
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [priority, shouldLoad]);

  // Refined parameter merging to ensure UI hints are ALWAYS hidden
  const baseParams = "autostart=1&ui_controls=0&ui_infos=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0&ui_hint=0&hint=0&no_hint=1&ui_animations=0&ui_theme=dark&transparent=1&autospin=0.15&scrollwheel=0&camera=0&preload=1&orbit_constraint_pitch=-0.3&dnt=1";
  const embedUrl = sceneUrl.includes("?")
    ? `${sceneUrl}&${baseParams}`
    : `${sceneUrl}?${baseParams}`;

  if (!isClient) {
    return (
      <div className="spline-loader">
        <div className="loader-inner">
          <div className="loader-spinner" />
          <p>Loading 3D...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="scene-bg" ref={containerRef}>
      {isLoading && shouldLoad && (
        <div className="spline-loader">
          <div className="loader-inner">
            <div className="loader-spinner" />
            <p>Preparing 3D Cinematic...</p>
          </div>
        </div>
      )}
      {shouldLoad && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        >
          <iframe
            title={title}
            src={embedUrl}
            frameBorder="0"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            allowFullScreen
            className="sketchfab-iframe"
            onLoad={() => setIsLoading(false)}
          />
          {/* Fail-safe blocker for stubborn UI hints */}
          <div className="scene-blocker" />
        </motion.div>
      )}
    </div>
  );
}
