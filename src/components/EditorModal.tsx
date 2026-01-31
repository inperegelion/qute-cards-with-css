import React, { useState, useEffect } from 'react';
import type { Card } from '../services/CardsStorage';
import { Card as CardPreview } from './Card';

interface EditorModalProps {
  isOpen: boolean;
  card: Card | null;
  onSave: (card: Omit<Card, 'id' | 'createdAt'> & { id?: string, createdAt?: number }) => void;
  onClose: () => void;
}

export const EditorModal: React.FC<EditorModalProps> = ({ isOpen, card, onSave, onClose }) => {
  const [content, setContent] = useState('');
  const [containerCss, setContainerCss] = useState('');
  const [textCss, setTextCss] = useState('');

  useEffect(() => {
    if (card) {
      setContent(card.content);
      setContainerCss(card.containerCss);
      setTextCss(card.textCss);
    } else {
      // Defaults for new card
      setContent('Your Quote Here');
      setContainerCss('background: #1e1e1e; border-radius: 12px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.3); border: 1px solid #333;');
      setTextCss('color: #ffffff; font-size: 1.2rem; font-family: sans-serif;');
    }
  }, [card, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      id: card?.id,
      createdAt: card?.createdAt,
      content,
      containerCss,
      textCss
    });
    onClose();
  };

  const previewCard: Card = {
    id: 'preview',
    content,
    containerCss,
    textCss,
    createdAt: Date.now()
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#1a1a1a',
        color: '#fff',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '1000px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)',
        border: '1px solid #333'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #333',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>{card ? 'Edit Card' : 'Create New Card'}</h2>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#888',
              fontSize: '1.5rem',
              cursor: 'pointer'
            }}
          >&times;</button>
        </div>

        {/* Body */}
        <div style={{
          display: 'flex',
          flex: 1,
          overflow: 'hidden',
          flexDirection: window.innerWidth < 768 ? 'column' : 'row'
        }}>
          {/* Inputs Column */}
          <div style={{
            flex: 1,
            padding: '20px',
            overflowY: 'auto',
            borderRight: '1px solid #333',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', color: '#aaa', fontWeight: 500 }}>Quote Content</label>
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                style={{
                  background: '#252525',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#fff',
                  minHeight: '100px',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
                placeholder="Enter your quote..."
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', color: '#aaa', fontWeight: 500 }}>Container CSS</label>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>Styles for the card background (e.g., background, border, padding)</p>
              <textarea
                value={containerCss}
                onChange={e => setContainerCss(e.target.value)}
                style={{
                  background: '#252525',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#9cdcfe', // VS Code-ish blue
                  fontFamily: 'monospace',
                  minHeight: '120px',
                  resize: 'vertical'
                }}
                placeholder="background: #333; ..."
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', color: '#aaa', fontWeight: 500 }}>Text CSS</label>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>Styles for the text content (e.g., color, font-size, font-family)</p>
              <textarea
                value={textCss}
                onChange={e => setTextCss(e.target.value)}
                style={{
                  background: '#252525',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#ce9178', // VS Code-ish orange
                  fontFamily: 'monospace',
                  minHeight: '120px',
                  resize: 'vertical'
                }}
                placeholder="color: white; ..."
              />
            </div>
          </div>

          {/* Preview Column */}
          <div style={{
            flex: 1,
            padding: '40px',
            backgroundColor: '#121212',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundImage: 'radial-gradient(#333 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#555', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>Live Preview</h3>
            <div style={{ width: '100%', maxWidth: '400px' }}>
              <CardPreview card={previewCard} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '20px',
          borderTop: '1px solid #333',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid #444',
              background: 'transparent',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 24px',
              borderRadius: '8px',
              border: 'none',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 600,
              boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)'
            }}
          >
            Save Card
          </button>
        </div>
      </div>
    </div>
  );
};
