export default {
  positioning: {
    about:  { x: -160, y: 340 },
    museum: { x: -380, y: -20 },
    posts:  { x: -400, y: -200 },
    faq:    { x: 400, y: 200 }
  },

  // ─── Yugure Sakura (夕暮れ桜) — single palette ───
  palette: {
    mainBg: 'transparent',
    windowBg: '#F5E6CC',            // washi paper under lantern light
    titleBarBg: '#DEBA8C',          // golden sky just at horizon
    titleColor: '#2C1C0C',          // sumi ink — deep warm brown-black
    textColor: '#2C1C0C',
    accentColor: '#C47A55',         // sakura petal lit by dusk
    dividerColor: '#B8926A',        // branch silhouette in evening
    frameStrokeColor: '#B8926A',
    footerTextColor: '#2C1C0C',
    footerBg: 'transparent',
    subtleBg: '#E8C898',            // fallen petals in last light
    cardSurface: '#FAF0E2',         // cream with amber warmth
    buttonBg: '#DEBA8C',
    buttonTextColor: '#2C1C0C',
    buttonBorderColor: '#B8926A',
    placeholderTextColor: '#B09878', // faded wood
    homePrimaryTextColor: '#2C1C0C',
    homeAccentTextColor: '#C47A55',
    homeSupportingTextColor: '#7A5838', // bark shadow in evening
    aboutQuoteColor: '#7A5838',
    faqQuestionBackground: '#E8C898',
    faqQuestionBorderColor: '#C47A55',
    mainBackgroundImage: '/sources/img/main/yugure.webp',
    mainBackgroundAudio: '/sources/aud/main/yugure.mp3',
    homeAboutIcon:      '/sources/ico/home/yugure/about.svg',
    homePostsIcon:      '/sources/ico/home/yugure/posts.svg',
    homeFaqIcon:        '/sources/ico/home/yugure/faq.svg',
    homeMuseumIcon:     '/sources/ico/home/yugure/museum.svg',
    // footerYoutubeIcon:  '/sources/ico/main/footer/dark/utub.svg',
    // footerLinkedinIcon: '/sources/ico/main/footer/dark/edin.svg',
    // footerGithubIcon:   '/sources/ico/main/footer/dark/gubhit.svg'
  },

  main: {
    backgroundImage: 'mainBackgroundImage',
    favicon: '/favicon.ico',
    // footer: {
    //   linkingIcons: {
    //     youtubeIcon:  { width: 32, height: 32, margin: 4, source: 'footerYoutubeIcon', url: 'https://youtube.com/@lbee2012/' },
    //     linkedinIcon: { width: 32, height: 32, margin: 4, source: 'footerLinkedinIcon', url: 'https://linkedin.com/in/lbee2012/' },
    //     githubIcon:   { width: 32, height: 32, margin: 4, source: 'footerGithubIcon', url: 'https://github.com/lbee2012/' },
    //   },
    //   description: {
    //     text: '© 2026 Long HOANG',
    //     fontSize: '1rem',
    //     fontWeight: 'bold',
    //     paddingTop: 4,
    //     color: 'footerTextColor',
    //     bg: 'footerBg'
    //   }
    // }
  },

  home: {
    window: { width: 800, height: 600, stroke: 4, bg: 'windowBg', radius: 10, overflowHidden: true },
    titleBar: { height: 60, padding: [0, 30, 0, 30], bg: 'titleBarBg' },
    titleText: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    contentArea: { height: 540, padding: [80, 0, 20, 0], bg: 'windowBg' },
    mainText: { fontSize: '5rem', fontWeight: 'bold', colors: ['homePrimaryTextColor', 'homeAccentTextColor'], marginLeft: 0 },
    supportingText: { fontSize: '2rem', fontWeight: 'bold', color: 'homeSupportingTextColor', marginTop: 20, marginBottom: 100 },
    navigationIcons: {
      aboutIcon:  { width: 80, height: 120, margin: 10, source: 'homeAboutIcon' },
      museumIcon: { width: 80, height: 120, margin: 10, source: 'homeMuseumIcon' },
      postsIcon:  { width: 80, height: 120, margin: 10, source: 'homePostsIcon' },
      faqIcon:    { width: 80, height: 120, margin: 10, source: 'homeFaqIcon' },
    },
    iconImage: { width: 80, height: 80 },
    iconLabel: { width: 80, height: 40, fontSize: '1.25rem', fontWeight: 'bold', color: 'textColor' },
  },

  about: {
    window: { width: 800, height: 600, stroke: 4, bg: 'windowBg', radius: 10, overflowHidden: true },
    titleBar: { height: 60, padding: [0, 30, 0, 30], bg: 'titleBarBg' },
    titleText: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    closeButton: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    contentArea: { height: 540, padding: [20, 40, 0, 40] },
    profileImage: { width: 150, height: 150, radius: 75, margin: [20, 20, 20, 60], source: '/sources/img/about/cn_mel.webp' },
    profileName: { fontSize: '2rem', fontWeight: 'bold', color: 'accentColor', margin: [50, 0, 0, 20] },
    profileQuote: { fontSize: '1.5rem', fontWeight: 'bold', color: 'aboutQuoteColor', margin: [0, 0, 0, 20] },
    divider: { offsetLeft: -40, width: 800, borderWidth: 0.5, color: 'dividerColor', opacity: 0.5, margin: [10, 0, 15, 0] },
    textStyles: { bodyText: { fontSize: '1rem', color: 'textColor', marginLeft: 40 }, headingText: { fontSize: '2rem', color: 'textColor' } },
  },

  faq: {
    window: { width: 600, height: 600, stroke: 4, bg: 'windowBg', radius: 10, overflowHidden: true },
    titleBar: { height: 60, padding: [0, 30, 0, 30], bg: 'titleBarBg' },
    titleText: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    closeButton: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    contentArea: { height: 540, padding: [0, 20, 0, 20] },
    scrollableArea: { height: 'calc(100% - 0px)', overflowY: 'auto' },
    expandIcon: { source: '/sources/ico/faq/arrow.webp', width: 16, height: 16, fontSize: '1rem', color: 'textColor' },
    questionItem: { backgroundColor: 'faqQuestionBackground', margin: [20, 0, 20, 0], padding: [17, 20, 17, 20], borderRadius: 5, fontSize: '1.25rem', fontWeight: 'bold', color: 'textColor', border: '2px solid faqQuestionBorderColor' },
    questionAnswer: { backgroundColor: 'windowBg', margin: [-20, 0, 20, 0], padding: [15, 20, 15, 20], border: '2px solid faqQuestionBorderColor', borderTop: 'none', borderRadius: '0 0 5px 5px', fontSize: '1rem', color: 'textColor' },
    toggleCheckbox: { position: 'absolute', opacity: 0, cursor: 'pointer' }
  },

  museum: {
    window: { width: 1000, height: 800, stroke: 4, bg: 'windowBg', radius: 10, overflowHidden: true },
    titleBar: { height: 60, padding: [0, 30, 0, 30], bg: 'titleBarBg' },
    titleText: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    closeButton: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    contentArea: { height: 740, padding: [20, 40, 20, 40] },
    sectionTitle:    { fontSize: '1.5rem',  fontWeight: 'bold',   color: 'titleColor', margin: [0, 0, 0, 0] },
    sectionSubTitle: { fontSize: '0.75rem', fontWeight: 'normal', color: 'textColor',  margin: [0, 0, 0, 20] },
    sectionContent:  { margin: [20, 20, 40, 20] },
    modalOverlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0, 0, 0, 0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, cursor: 'zoom-out' },
    modalContent: { maxWidth: '90vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'zoom-out' },
    modalImage: { width: 'auto', height: '60vh', objectFit: 'contain', borderRadius: 10, marginBottom: 20, cursor: 'zoom-out' },
    modalDescription: { backgroundColor: 'windowBg', padding: 20, borderRadius: 10, maxWidth: 900, fontSize: '1rem', color: 'textColor', lineHeight: 1.5, whiteSpace: 'pre-line' },
    books: {
      sectionTitle:    { fontSize: '1.25rem', fontWeight: 'bold',   color: 'titleColor' },
      itemImage:       { width: 300, height: 225, radius: 10 },
      item1:           { source: '/sources/img/museum/book/atomic_habits_vie.webp' },
      item2:           { source: '/sources/img/museum/book/deep_work_vie.webp' },
      itemDescription: { fontSize: '1rem', fontWeight: 'normal', color: 'textColor', marginSide: 40 },
      itemFrame1:      { width: 880, height: 225, marginBottom: 40 },
      itemFrame2:      { width: 880, height: 225 }
    },
    techs: {
      sectionTitle: { fontSize: '1.25rem', fontWeight: 'bold', color: 'titleColor' },
      imageDir: '/sources/img/museum/tech',
      deviceImage: { width: 205, height: 205, spacing: 20, borderRadius: 10, backgroundColor: 'subtleBg', cursor: 'zoom-in' },
    },
    effects: {
      sectionTitle: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor', margin: [0, 0, 0, 0] },
      contentArea:  { padding: [20, 20, 40, 20] },
      spacing:      { rowGap: 20, columnGap: 20, rowHeight: 240 },
      videoItems: [
        { key: 'galazy',   title: 'galazy',   source: '/sources/vid/work/galazy.mp4',   aspectRatio: '16 / 9', row: 1, position: 0 },
        { key: 'twilight', title: 'twilight', source: '/sources/vid/work/twilight.mp4', aspectRatio: '16 / 9', row: 1, position: 1 },
      ],
      playbackSettings: { autoplay: false, muted: true, loop: false, controls: true, preload: 'auto', objectFit: 'cover' }
    },
    diy:          { sectionTitle: { fontSize: '1.25rem', fontWeight: 'bold', color: 'titleColor' } },
    achievements: {
      sectionTitle:   { fontSize: '1.25rem', fontWeight: 'bold', color: 'titleColor' },
      gameFrame1:     { width: 880, height: 225, marginBottom: 40 },
      gameFrame2:     { width: 880, height: 208 },
      gameImage1:     { width: 300, height: 225, borderRadius: 10, source: '/sources/img/museum/game/free_fire.webp' },
      gameImage2:     { width: 300, height: 208, borderRadius: 10, source: '/sources/img/museum/game/arena_of_valor.webp' },
      gameTitle:       { fontSize: '1.25rem', fontWeight: 'bold',   color: 'titleColor', margin: [20, 0, 5, 40] },
      gameDescription: { fontSize: '1rem',    fontWeight: 'normal', color: 'textColor',  margin: [5,  0, 0, 40] }
    },
    inspirations: { sectionTitle: { fontSize: '1.25rem', fontWeight: 'bold', color: 'titleColor' } },
  },

  posts: {
    window: { width: 600, height: 400, stroke: 4, bg: 'windowBg', radius: 10, overflowHidden: true },
    titleBar: { height: 60, padding: [0, 30, 0, 30], bg: 'titleBarBg' },
    titleText: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    closeButton: { fontSize: '1.5rem', fontWeight: 'bold', color: 'titleColor' },
    contentArea: { height: 340, padding: [20, 40, 20, 40] },
    placeholderText: { fontSize: '1rem', color: 'textColor' }
  },
};
