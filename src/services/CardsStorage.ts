export interface Card {
  id: string;
  content: string;
  textCss: string;
  containerCss: string;
  createdAt: number;
}

const STORAGE_KEY = 'quote-cards-data';

export const CardsStorage = {
  getAll: (): Card[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },
  save: (card: Card): void => {
    const cards = CardsStorage.getAll();
    const index = cards.findIndex(c => c.id === card.id);
    if (index >= 0) {
      cards[index] = card;
    } else {
      cards.push(card);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  },
  delete: (id: string): void => {
    const cards = CardsStorage.getAll();
    const newCards = cards.filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCards));
  }
};
