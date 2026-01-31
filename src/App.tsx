import { useState, useEffect } from 'react';
import { CardsStorage } from './services/CardsStorage';
import type { Card } from './services/CardsStorage';
import { CardGrid } from './components/CardGrid';
import { EditorModal } from './components/EditorModal';
import './App.css';

function App() {
  const [cards, setCards] = useState<Card[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = () => {
    setCards(CardsStorage.getAll().sort((a, b) => b.createdAt - a.createdAt));
  };

  const handleCreateNew = () => {
    setEditingCard(null);
    setIsModalOpen(true);
  };

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setIsModalOpen(true);
  };

  const handleSaveCard = (cardData: Omit<Card, 'id' | 'createdAt'> & { id?: string }) => {
    const newCard: Card = {
      id: cardData.id || crypto.randomUUID(),
      content: cardData.content,
      containerCss: cardData.containerCss,
      textCss: cardData.textCss,
      createdAt: cardData.id ? (cards.find(c => c.id === cardData.id)?.createdAt || Date.now()) : Date.now(),
    };
    CardsStorage.save(newCard);
    loadCards();
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Quote Cards</h1>
        <button className="create-btn" onClick={handleCreateNew}>
          + Create New
        </button>
      </header>

      <main className="app-main">
        {cards.length === 0 ? (
          <div className="empty-state">
            <p>No cards yet. Create one to get started!</p>
            <button className="create-btn-secondary" onClick={handleCreateNew}>Create First Card</button>
          </div>
        ) : (
          <CardGrid cards={cards} onCardClick={handleEditCard} />
        )}
      </main>

      <EditorModal 
        isOpen={isModalOpen} 
        card={editingCard} 
        onSave={handleSaveCard} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

export default App;
