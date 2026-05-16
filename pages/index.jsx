import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import uiSpec from '../src/ui-spec';
import HomeWindow from '../src/components/HomeWindow';
import dynamic from 'next/dynamic';

const AboutWindow = dynamic(() => import('../src/components/AboutWindow'), { ssr: false });
const MuseumWindow = dynamic(() => import('../src/components/MuseumWindow'), { ssr: false });
const FaqWindow = dynamic(() => import('../src/components/FaqWindow'), { ssr: false });
const PostsWindow = dynamic(() => import('../src/components/PostsWindow'), { ssr: false });
import { useThemedSpec } from '../src/theme/useThemedSpec';

const WINDOW_KEYS = ['about', 'faq', 'museum', 'posts'];
const ANIMATION_DURATION = 240;
const WINDOW_POSITION_STORAGE_KEY = 'erichy-window-positions';

export default function Home() {
  const mainCfg = useThemedSpec('main');
  const basePositions = useMemo(() => uiSpec.positioning || {}, []);
  const [windowLifecycle, setWindowLifecycle] = useState(() =>
    WINDOW_KEYS.reduce((acc, key) => {
      acc[key] = { isMounted: false, isOpen: false };
      return acc;
    }, {})
  );
  const [zStack, setZStack] = useState(['home']);
  const closeTimers = useRef({});
  const [windowPositions, setWindowPositions] = useState(() => ({ ...basePositions }));

  const bringToFront = (key) => {
    setZStack((prev) => {
      const filtered = prev.filter((item) => item !== key);
      return [...filtered, key];
    });
  };

  const openWindow = (key) => {
    if (!WINDOW_KEYS.includes(key)) return;

    if (closeTimers.current[key]) {
      clearTimeout(closeTimers.current[key]);
      closeTimers.current[key] = undefined;
    }

    let shouldAnimate = true;
    setWindowLifecycle((prev) => {
      const current = prev[key];
      if (current?.isMounted && current.isOpen) {
        shouldAnimate = false;
        return prev;
      }
      return {
        ...prev,
        [key]: { isMounted: true, isOpen: current?.isMounted ? current.isOpen : false }
      };
    });

    if (!shouldAnimate) {
      bringToFront(key);
      return;
    }

    setTimeout(() => {
      setWindowLifecycle((prev) => {
        const current = prev[key];
        if (!current?.isMounted || current.isOpen) {
          return prev;
        }
        return { ...prev, [key]: { ...current, isOpen: true } };
      });
    }, 20);

    bringToFront(key);
  };

  useEffect(() => {
    const timers = closeTimers.current;
    return () => {
      Object.values(timers).forEach((timer) => {
        if (timer) clearTimeout(timer);
      });
    };
  }, []);

  const closeWindow = (key) => {
    if (!WINDOW_KEYS.includes(key)) return;

    setWindowLifecycle((prev) => {
      const current = prev[key];
      if (!current?.isMounted) return prev;
      return { ...prev, [key]: { ...current, isOpen: false } };
    });

    if (closeTimers.current[key]) {
      clearTimeout(closeTimers.current[key]);
    }

    closeTimers.current[key] = setTimeout(() => {
      setWindowLifecycle((prev) => {
        const current = prev[key];
        if (!current || current.isOpen) {
          return prev;
        }
        return { ...prev, [key]: { isMounted: false, isOpen: false } };
      });
      setZStack((prev) => prev.filter((item) => item !== key));
      closeTimers.current[key] = undefined;
    }, ANIMATION_DURATION);
  };

  const handleFocus = (key) => {
    bringToFront(key);
  };

  const getZIndex = (key) => {
    const index = zStack.indexOf(key);
    return 100 + (index === -1 ? 0 : index);
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const raw = window.sessionStorage.getItem(WINDOW_POSITION_STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setWindowPositions((prev) => ({ ...prev, ...parsed }));
      } catch (error) {
        console.warn('Failed to parse stored window positions', error);
        window.sessionStorage.removeItem(WINDOW_POSITION_STORAGE_KEY);
      }
    }
  }, [basePositions]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleBeforeUnload = () => {
      window.sessionStorage.removeItem(WINDOW_POSITION_STORAGE_KEY);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const getDefaultPosition = (key) => windowPositions[key] || basePositions[key] || { x: 0, y: 0 };

  const handleWindowDragStop = useCallback((key, data) => {
    setWindowPositions((prev) => {
      const next = { ...prev, [key]: { x: data.x, y: data.y } };
      if (typeof window !== 'undefined') {
        const storable = WINDOW_KEYS.reduce((acc, windowKey) => {
          if (next[windowKey]) {
            acc[windowKey] = next[windowKey];
          }
          return acc;
        }, {});
        window.sessionStorage.setItem(WINDOW_POSITION_STORAGE_KEY, JSON.stringify(storable));
      }
      return next;
    });
  }, []);
  return (
    <>
      {/* Background image with blur effect */}
      <div
        style={{
          position: 'fixed',
          top: '-20px',
          left: '-20px',
          right: '-20px',
          bottom: '-20px',
          backgroundImage: `url(${mainCfg.backgroundImage})`,
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          filter: 'blur(14px)',
          zIndex: -1
        }}
      />
      <main style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', color: mainCfg?.textColor }}>
        <HomeWindow onOpen={openWindow} />
        {windowLifecycle.about.isMounted && (
          <AboutWindow
            onClose={() => closeWindow('about')}
            onFocus={() => handleFocus('about')}
            zIndex={getZIndex('about')}
            isOpen={windowLifecycle.about.isOpen}
            defaultPosition={getDefaultPosition('about')}
            onDragStop={(event, data) => handleWindowDragStop('about', data)}
          />
        )}
        {windowLifecycle.museum.isMounted && (
          <MuseumWindow
            onClose={() => closeWindow('museum')}
            onFocus={() => handleFocus('museum')}
            zIndex={getZIndex('museum')}
            isOpen={windowLifecycle.museum.isOpen}
            defaultPosition={getDefaultPosition('museum')}
            onDragStop={(event, data) => handleWindowDragStop('museum', data)}
          />
        )}
        {windowLifecycle.posts.isMounted && (
          <PostsWindow
            onClose={() => closeWindow('posts')}
            onFocus={() => handleFocus('posts')}
            zIndex={getZIndex('posts')}
            isOpen={windowLifecycle.posts.isOpen}
            defaultPosition={getDefaultPosition('posts')}
            onDragStop={(event, data) => handleWindowDragStop('posts', data)}
          />
        )}
        {windowLifecycle.faq.isMounted && (
          <FaqWindow
            onClose={() => closeWindow('faq')}
            onFocus={() => handleFocus('faq')}
            zIndex={getZIndex('faq')}
            isOpen={windowLifecycle.faq.isOpen}
            defaultPosition={getDefaultPosition('faq')}
            onDragStop={(event, data) => handleWindowDragStop('faq', data)}
          />
        )}
      </main>
    </>
  );
}
