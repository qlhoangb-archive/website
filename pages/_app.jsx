import '../styles/globals.css';
import React, { useEffect, useMemo } from 'react';
import { JetBrains_Mono } from 'next/font/google';
import Head from 'next/head';
import uiSpec from '../src/ui-spec';
import { ThemeContext } from '../src/theme/ThemeContext';

// Self-host JetBrains Mono via next/font
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-jetbrains-mono'
});

export default function App({ Component, pageProps }) {
  const palette = uiSpec.palette;

  // Background music — autoplays or starts on first interaction if browser blocks
  useEffect(() => {
    const audio = new Audio('/sources/aud/main/tsunagu.mp3');
    audio.loop = true;
    audio.volume = 0.4;

    const tryPlay = () => {
      audio.play().catch(() => {
        // Autoplay blocked — wait for first user interaction
        const onInteraction = () => {
          audio.play().catch(() => {});
        };
        window.addEventListener('click',      onInteraction, { once: true });
        window.addEventListener('keydown',    onInteraction, { once: true });
        window.addEventListener('touchstart', onInteraction, { once: true });
      });
    };

    tryPlay();
    return () => { audio.pause(); audio.src = ''; };
  }, []);

  const criticalImagePreloads = useMemo(() => {
    const imageSources = [
      palette.mainBackgroundImage,
      uiSpec.about?.profileImage?.source
    ];
    return [...new Set(imageSources.filter(Boolean))];
  }, [palette]);

  return (
    <ThemeContext.Provider value={{ palette }}>
      <div className={jetbrainsMono.className} style={{ backgroundColor: palette.mainBg, minHeight: '100vh' }}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href={uiSpec.main.favicon} />
          {criticalImagePreloads.map((href) => (
            <link key={href} rel="preload" as="image" href={href} />
          ))}
          <title>erichy</title>
        </Head>
        <Component {...pageProps} />
      </div>
    </ThemeContext.Provider>
  );
}
