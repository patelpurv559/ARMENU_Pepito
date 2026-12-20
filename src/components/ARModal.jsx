import React from 'react';

const ARModal = ({ modelUrl, onClose }) => {
  if (!modelUrl) return null;

  return (
    <div className="modal active" role="presentation">
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="ar-modal-title">
        <div className="modal-header">
          <div>
            <span className="modal-kicker">Take a closer look</span>
            <h3 id="ar-modal-title">Your 3D preview</h3>
          </div>
          <button className="close-btn" type="button" onClick={onClose} aria-label="Close 3D preview">×</button>
        </div>
        <div className="viewer-container">
          <model-viewer
            id="arViewer"
            src={modelUrl}
            alt="Interactive 3D food preview"
            ar
            ar-modes="webxr scene-viewer quick-look"
            ar-placement="floor"
            camera-controls
            auto-rotate
            loading="lazy"
            shadow-intensity="1.5"
            shadow-softness="0.5"
            exposure="1.1"
            environment-image="neutral"
            interaction-prompt="auto"
          >
            <button slot="ar-button" className="custom-ar-launch" type="button">
              <span aria-hidden="true">✦</span> Launch AR in your space
            </button>
          </model-viewer>
        </div>
        <div className="modal-footnote"><span className="footnote-dot" /> Drag to explore · Tap the AR button to place it on your table</div>
      </div>
    </div>
  );
};

export default ARModal;
