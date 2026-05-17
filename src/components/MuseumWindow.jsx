import React, { useRef, useState } from 'react';
import Draggable from 'react-draggable';
import { useSpec, palette } from '../utils/spec';
import { useDragState } from '../hooks/useDragState';
import { DEFAULT_TECH_DESCRIPTION, TECH_ITEMS, getTechDescription } from '../data/tech-desc';

function MuseumEffectsRow({ effectsCfg }) {
  const videoItems = (effectsCfg.videoItems || []).slice(0, 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: effectsCfg.spacing?.rowGap ? effectsCfg.spacing.rowGap + 'px' : '20px', height: '240px' }}>
      <div
        style={{
          display: 'flex',
          height: effectsCfg.spacing?.rowHeight ? effectsCfg.spacing.rowHeight + 'px' : '240px',
          gap: effectsCfg.spacing?.columnGap ? effectsCfg.spacing.columnGap + 'px' : '20px',
          alignItems: 'stretch'
        }}
      >
        {videoItems.map((item) => (
          <div
            key={item.key}
            style={{
              aspectRatio: item.aspectRatio,
              overflow: 'hidden',
              borderRadius: '10px',
              backgroundColor: '#000',
              flex: '0 0 auto',
              height: '100%'
            }}
          >
            <video
              src={item.source}
              title={item.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: effectsCfg.playbackSettings?.objectFit || 'cover',
                display: 'block'
              }}
              controls={effectsCfg.playbackSettings?.controls ?? true}
              autoPlay={effectsCfg.playbackSettings?.autoplay ?? false}
              muted={effectsCfg.playbackSettings?.muted ?? true}
              loop={effectsCfg.playbackSettings?.loop ?? false}
              preload={effectsCfg.playbackSettings?.preload || 'auto'}
              playsInline
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function MuseumWindow({
  onClose,
  onFocus = () => { },
  zIndex = 1,
  isOpen = true,
  defaultPosition = { x: 0, y: 0 },
  onDragStop = () => { }
}) {
  const cfg = useSpec('museum');
  const effectsCfg = cfg.effects || {};
  const [zoomedImage, setZoomedImage] = useState(null);
  const handleFocus = () => onFocus();
  const nodeRef = useRef(null);
  const { isDragging, handleDragStart, handleDragStop } = useDragState(handleFocus, onDragStop);
  const frameStroke = cfg.window.strokeColor || palette.frameStrokeColor || '#000000';

  const handleImageClick = (item, imageSrc) => {
    if (!imageSrc) return;

    const description = getTechDescription(item.key) || DEFAULT_TECH_DESCRIPTION;
    setZoomedImage({ index: item.order, src: imageSrc, description });
  };

  const handleModalClose = () => {
    setZoomedImage(null);
  };

  return (
    <>
      <Draggable nodeRef={nodeRef} handle=".handle" defaultPosition={defaultPosition} onStart={handleDragStart} onStop={handleDragStop}>
        <div
          ref={nodeRef}
          onMouseDown={handleFocus}
          className={`window-frame ${isDragging ? 'window-dragging' : ''} ${isOpen ? 'window-open' : 'window-closed'}`}
          style={{
            position: 'absolute',
            width: cfg.window.width + 'px',
            height: cfg.window.height + 'px',
            zIndex,
            backgroundColor: cfg.window.bg,
            border: cfg.window.stroke + 'px solid ' + frameStroke,
            borderRadius: cfg.window.radius + 'px',
            display: 'flex',
            flexDirection: 'column',
            boxSizing: 'border-box',
            overflow: 'hidden'
          }}
        >
          {/* title-bar */}
          <div
            style={{
              height: cfg.titleBar.height + 'px',
              backgroundColor: cfg.titleBar.bg,
              paddingTop: cfg.titleBar.padding[0] + 'px',
              paddingRight: cfg.titleBar.padding[1] + 'px',
              paddingBottom: cfg.titleBar.padding[2] + 'px',
              paddingLeft: cfg.titleBar.padding[3] + 'px',
              borderBottom: '4px solid ' + frameStroke,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxSizing: 'border-box'
            }}
            className="handle"
          >
            <span
              style={{
                fontSize: cfg.titleText.fontSize,
                fontWeight: cfg.titleText.fontWeight,
                color: cfg.titleText.color
              }}
            >
              museum
            </span>
            <button
              onMouseDown={e => e.stopPropagation()}
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '0px',
                cursor: 'pointer'
              }}
            >
              <span
                style={{
                  fontSize: cfg.closeButton.fontSize,
                  fontWeight: cfg.closeButton.fontWeight,
                  color: cfg.closeButton.color
                }}
              >
                [x]
              </span>
            </button>
          </div>

          {/* content-area */}
          <div
            style={{
              flex: '1',
              paddingTop: cfg.contentArea.padding[0] + 'px',
              paddingRight: cfg.contentArea.padding[1] + 'px',
              paddingBottom: cfg.contentArea.padding[2] + 'px',
              paddingLeft: cfg.contentArea.padding[3] + 'px',
              boxSizing: 'border-box',
              overflow: 'auto'
            }}
            className="museum-scrollbar-hidden"
          >
            {/* Section 1: BOOKS */}
            <div>
              <h2
                style={{
                  fontSize: cfg.sectionTitle.fontSize,
                  fontWeight: cfg.sectionTitle.fontWeight,
                  color: cfg.sectionTitle.color,
                  marginTop: cfg.sectionTitle.margin[0] + 'px',
                  marginRight: cfg.sectionTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionTitle.margin[3] + 'px'
                }}
              >
                BOOKS
              </h2>
              <p
                style={{
                  fontSize: cfg.sectionSubTitle.fontSize,
                  fontWeight: cfg.sectionSubTitle.fontWeight,
                  color: cfg.sectionSubTitle.color,
                  marginTop: cfg.sectionSubTitle.margin[0] + 'px',
                  marginRight: cfg.sectionSubTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionSubTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionSubTitle.margin[3] + 'px'
                }}
              >
                (scholzing)
              </p>

              <div
                style={{
                  marginTop: cfg.sectionContent.margin[0] + 'px',
                  marginRight: cfg.sectionContent.margin[1] + 'px',
                  marginBottom: cfg.sectionContent.margin[2] + 'px',
                  marginLeft: cfg.sectionContent.margin[3] + 'px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                {/* Book 1 Frame - Image left, description right */}
                <div
                  style={{
                    width: cfg.books.itemFrame1.width + 'px',
                    height: cfg.books.itemFrame1.height + 'px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: cfg.books.itemFrame1.marginBottom + 'px'
                  }}
                >
                  <img
                    src={cfg.books.item1.source}
                    alt="Atomic Habits"
                    style={{
                      width: cfg.books.itemImage.width + 'px',
                      height: cfg.books.itemImage.height + 'px',
                      borderRadius: cfg.books.itemImage.radius + 'px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{ flex: 1, marginLeft: '40px' }}>
                    <h3
                      style={{
                        fontSize: cfg.books.sectionTitle.fontSize,
                        fontWeight: cfg.books.sectionTitle.fontWeight,
                        color: cfg.books.sectionTitle.color,
                        margin: '0 0 10px 0'
                      }}
                    >
                      atomic habits - james clear
                    </h3>
                    <p
                      style={{
                        fontSize: cfg.books.itemDescription.fontSize,
                        fontWeight: cfg.books.itemDescription.fontWeight,
                        color: cfg.books.itemDescription.color,
                        margin: 0
                      }}
                    >
                      a vietnamized ver, i borrowed this book from a family member<br />
                      this book is crazy
                    </p>
                  </div>
                </div>

                {/* Book 2 Frame - Image right, description left */}
                <div
                  style={{
                    width: cfg.books.itemFrame2.width + 'px',
                    height: cfg.books.itemFrame2.height + 'px',
                    display: 'flex',
                    alignItems: 'flex-start'
                  }}
                >
                  <div style={{ flex: 1, marginRight: '40px', textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                    <h3
                      style={{
                        fontSize: cfg.books.sectionTitle.fontSize,
                        fontWeight: cfg.books.sectionTitle.fontWeight,
                        color: cfg.books.sectionTitle.color,
                        margin: '0 0 10px 0'
                      }}
                    >
                      deep work - cal newport
                    </h3>
                    <p
                      style={{
                        fontSize: cfg.books.itemDescription.fontSize,
                        fontWeight: cfg.books.itemDescription.fontWeight,
                        color: cfg.books.itemDescription.color,
                        margin: 0
                      }}
                    >
                      bought this one on an online store<br />
                      this book is also crazy
                    </p>
                  </div>
                  <img
                    src={cfg.books.item2.source}
                    alt="Deep Work"
                    style={{
                      width: cfg.books.itemImage.width + 'px',
                      height: cfg.books.itemImage.height + 'px',
                      borderRadius: cfg.books.itemImage.radius + 'px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: TECH */}
            <div>
              <h2
                style={{
                  fontSize: cfg.sectionTitle.fontSize,
                  fontWeight: cfg.sectionTitle.fontWeight,
                  color: cfg.sectionTitle.color,
                  marginTop: cfg.sectionTitle.margin[0] + 'px',
                  marginRight: cfg.sectionTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionTitle.margin[3] + 'px'
                }}
              >
                TECH
              </h2>
              <p
                style={{
                  fontSize: cfg.sectionSubTitle.fontSize,
                  fontWeight: cfg.sectionSubTitle.fontWeight,
                  color: cfg.sectionSubTitle.color,
                  marginTop: cfg.sectionSubTitle.margin[0] + 'px',
                  marginRight: cfg.sectionSubTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionSubTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionSubTitle.margin[3] + 'px'
                }}
              >
                (stuff that shaped ma life)
              </p>

              <div
                style={{
                  marginTop: cfg.sectionContent.margin[0] + 'px',
                  marginRight: cfg.sectionContent.margin[1] + 'px',
                  marginBottom: cfg.sectionContent.margin[2] + 'px',
                  marginLeft: cfg.sectionContent.margin[3] + 'px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: cfg.techs.deviceImage.spacing + 'px'
                }}
              >
                {TECH_ITEMS.map((item) => {
                  const source = `${cfg.techs.imageDir}/${item.fileName}`;
                  const hasImage = Boolean(source);
                  return (
                    <div
                      key={item.key}
                      style={{
                        width: cfg.techs.deviceImage.width + 'px',
                        height: cfg.techs.deviceImage.height + 'px',
                        backgroundColor: cfg.techs.deviceImage.backgroundColor,
                        borderRadius: cfg.techs.deviceImage.borderRadius + 'px',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: hasImage ? cfg.techs.deviceImage.cursor : 'default',
                        transition: 'transform 0.2s ease',
                        willChange: hasImage ? 'transform' : 'auto'
                      }}
                      onClick={() => handleImageClick(item, source)}
                      onMouseEnter={(e) => {
                        if (hasImage) e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        if (hasImage) e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      {hasImage ? (
                        <img
                          src={source}
                          alt={item.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      ) : (
                        <span style={{ color: palette.placeholderTextColor || '#555555', fontSize: '0.85rem', textAlign: 'center', padding: '0 12px' }}>
                          coming soon
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 3: EFFECTS */}
            <div>
              <h2
                style={{
                  fontSize: effectsCfg.sectionTitle?.fontSize || cfg.sectionTitle.fontSize,
                  fontWeight: effectsCfg.sectionTitle?.fontWeight || cfg.sectionTitle.fontWeight,
                  color: effectsCfg.sectionTitle?.color || cfg.sectionTitle.color,
                  marginTop: effectsCfg.sectionTitle?.margin?.[0] + 'px',
                  marginRight: effectsCfg.sectionTitle?.margin?.[1] + 'px',
                  marginBottom: effectsCfg.sectionTitle?.margin?.[2] + 'px',
                  marginLeft: effectsCfg.sectionTitle?.margin?.[3] + 'px'
                }}
              >
                EFFECTS
              </h2>
              <p
                style={{
                  fontSize: cfg.sectionSubTitle.fontSize,
                  fontWeight: cfg.sectionSubTitle.fontWeight,
                  color: cfg.sectionSubTitle.color,
                  marginTop: cfg.sectionSubTitle.margin[0] + 'px',
                  marginRight: cfg.sectionSubTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionSubTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionSubTitle.margin[3] + 'px'
                }}
              >
                (period memories)
              </p>

              <div
                style={{
                  marginTop: effectsCfg.contentArea?.padding?.[0] + 'px',
                  marginRight: effectsCfg.contentArea?.padding?.[1] + 'px',
                  marginBottom: effectsCfg.contentArea?.padding?.[2] + 'px',
                  marginLeft: effectsCfg.contentArea?.padding?.[3] + 'px'
                }}
              >
                <MuseumEffectsRow effectsCfg={effectsCfg} />
              </div>
            </div>

            {/* Section 4: GAMING */}
            <div>
              <h2
                style={{
                  fontSize: cfg.sectionTitle.fontSize,
                  fontWeight: cfg.sectionTitle.fontWeight,
                  color: cfg.sectionTitle.color,
                  marginTop: cfg.sectionTitle.margin[0] + 'px',
                  marginRight: cfg.sectionTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionTitle.margin[3] + 'px'
                }}
              >
                GAMING
              </h2>
              <p
                style={{
                  fontSize: cfg.sectionSubTitle.fontSize,
                  fontWeight: cfg.sectionSubTitle.fontWeight,
                  color: cfg.sectionSubTitle.color,
                  marginTop: cfg.sectionSubTitle.margin[0] + 'px',
                  marginRight: cfg.sectionSubTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionSubTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionSubTitle.margin[3] + 'px'
                }}
              >
                (old-school badges)
              </p>

              <div
                style={{
                  marginTop: cfg.sectionContent.margin[0] + 'px',
                  marginRight: cfg.sectionContent.margin[1] + 'px',
                  marginBottom: cfg.sectionContent.margin[2] + 'px',
                  marginLeft: cfg.sectionContent.margin[3] + 'px'
                }}
              >
                {/* Game 1 */}
                <div
                  style={{
                    width: cfg.achievements.gameFrame1.width + 'px',
                    height: cfg.achievements.gameFrame1.height + 'px',
                    display: 'flex',
                    marginBottom: cfg.achievements.gameFrame1.marginBottom + 'px'
                  }}
                >
                  <img
                    src={cfg.achievements.gameImage1.source}
                    alt="Game 1"
                    style={{
                      width: cfg.achievements.gameImage1.width + 'px',
                      height: cfg.achievements.gameImage1.height + 'px',
                      objectFit: 'cover',
                      borderRadius: cfg.achievements.gameImage1.borderRadius + 'px',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease'
                    }}
                    onClick={() => setZoomedImage({ src: cfg.achievements.gameImage1.source, description: 'freefire — grandmaster vietnam no.1 rank\ndeath match, season 7\ni\'ve played for straight around 32 hours,\nfrom the beginning of new season 7' })}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{ flex: 1 }}>
                    <h3
                      style={{
                        fontSize: cfg.achievements.gameTitle.fontSize,
                        fontWeight: cfg.achievements.gameTitle.fontWeight,
                        color: cfg.achievements.gameTitle.color,
                        marginTop: cfg.achievements.gameTitle.margin[0] + 'px',
                        marginRight: cfg.achievements.gameTitle.margin[1] + 'px',
                        marginBottom: cfg.achievements.gameTitle.margin[2] + 'px',
                        marginLeft: cfg.achievements.gameTitle.margin[3] + 'px'
                      }}
                    >
                      freefire
                    </h3>
                    <p
                      style={{
                        fontSize: cfg.achievements.gameDescription.fontSize,
                        fontWeight: cfg.achievements.gameDescription.fontWeight,
                        color: cfg.achievements.gameDescription.color,
                        marginTop: cfg.achievements.gameDescription.margin[0] + 'px',
                        marginRight: cfg.achievements.gameDescription.margin[1] + 'px',
                        marginBottom: cfg.achievements.gameDescription.margin[2] + 'px',
                        marginLeft: cfg.achievements.gameDescription.margin[3] + 'px'
                      }}
                    >
                      vie no.1 grandmastered<br />
                      death match- dakara season 7<br /><br />
                      straightly played for 32 hours
                    </p>
                  </div>
                </div>

                {/* Game 2 */}
                <div
                  style={{
                    width: cfg.achievements.gameFrame2.width + 'px',
                    height: cfg.achievements.gameFrame2.height + 'px',
                    display: 'flex'
                  }}
                >
                  <img
                    src={cfg.achievements.gameImage2.source}
                    alt="Game 2"
                    style={{
                      width: cfg.achievements.gameImage2.width + 'px',
                      height: cfg.achievements.gameImage2.height + 'px',
                      objectFit: 'cover',
                      borderRadius: cfg.achievements.gameImage2.borderRadius + 'px',
                      cursor: 'pointer',
                      transition: 'transform 0.2s ease'
                    }}
                    onClick={() => setZoomedImage({ src: cfg.achievements.gameImage2.source, description: 'arena of valor (lien quan mobile) — y\'bneth, vietnam no.1\nin season 22\ni got this badge few times,\nbut this pic is the first, the earliest (oldest)' })}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{ flex: 1 }}>
                    <h3
                      style={{
                        fontSize: cfg.achievements.gameTitle.fontSize,
                        fontWeight: cfg.achievements.gameTitle.fontWeight,
                        color: cfg.achievements.gameTitle.color,
                        marginTop: cfg.achievements.gameTitle.margin[0] + 'px',
                        marginRight: cfg.achievements.gameTitle.margin[1] + 'px',
                        marginBottom: cfg.achievements.gameTitle.margin[2] + 'px',
                        marginLeft: cfg.achievements.gameTitle.margin[3] + 'px'
                      }}
                    >
                      arena of valor
                    </h3>
                    <p
                      style={{
                        fontSize: cfg.achievements.gameDescription.fontSize,
                        fontWeight: cfg.achievements.gameDescription.fontWeight,
                        color: cfg.achievements.gameDescription.color,
                        marginTop: cfg.achievements.gameDescription.margin[0] + 'px',
                        marginRight: cfg.achievements.gameDescription.margin[1] + 'px',
                        marginBottom: cfg.achievements.gameDescription.margin[2] + 'px',
                        marginLeft: cfg.achievements.gameDescription.margin[3] + 'px'
                      }}
                    >
                      y'bneth - vie no.1<br />
                      season 22 - highing ~1700p<br /><br />
                      this pic wa the first among few
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 5: PICS */}
            <div>
              <h2
                style={{
                  fontSize: cfg.sectionTitle.fontSize,
                  fontWeight: cfg.sectionTitle.fontWeight,
                  color: cfg.sectionTitle.color,
                  marginTop: cfg.sectionTitle.margin[0] + 'px',
                  marginRight: cfg.sectionTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionTitle.margin[3] + 'px'
                }}
              >
                PICS
              </h2>
              <p
                style={{
                  fontSize: cfg.sectionSubTitle.fontSize,
                  fontWeight: cfg.sectionSubTitle.fontWeight,
                  color: cfg.sectionSubTitle.color,
                  marginTop: cfg.sectionSubTitle.margin[0] + 'px',
                  marginRight: cfg.sectionSubTitle.margin[1] + 'px',
                  marginBottom: cfg.sectionSubTitle.margin[2] + 'px',
                  marginLeft: cfg.sectionSubTitle.margin[3] + 'px'
                }}
              >
                (found inspiring)
              </p>

              <div
                style={{
                  marginTop: cfg.sectionContent.margin[0] + 'px',
                  marginRight: cfg.sectionContent.margin[1] + 'px',
                  marginBottom: cfg.sectionContent.margin[2] + 'px',
                  marginLeft: cfg.sectionContent.margin[3] + 'px'
                }}
              >
                {/* Empty section as requested */}
              </div>
            </div>
          </div>
        </div>
      </Draggable>

      {/* Zoom Modal */}
      {zoomedImage && (
        <div
          style={cfg.modalOverlay}
          onClick={handleModalClose}
        >
          <div
            style={cfg.modalContent}
          >
            <img
              src={zoomedImage.src}
              alt={`Tech Device ${zoomedImage.index}`}
              style={cfg.modalImage}
            />
            <div style={cfg.modalDescription}>
              {zoomedImage.description}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MuseumWindow;
