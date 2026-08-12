import { Amplify } from 'aws-amplify';
import outputs from '../../amplify_outputs.json';
import { Bar, Cocktail, MOCK_SYDNEY_BARS, MOCK_COCKTAILS } from '../data/mockData';

// Configure Amplify with deployed outputs
Amplify.configure(outputs);

export const dataService = {
  async getBars(): Promise<Bar[]> {
    return MOCK_SYDNEY_BARS;
  },

  async getCocktailsForBar(barId: string): Promise<Cocktail[]> {
    return MOCK_COCKTAILS.filter(c => c.barId === barId);
  },

  async searchCocktails(query: string): Promise<Cocktail[]> {
    const q = query.toLowerCase();
    return MOCK_COCKTAILS.filter(c => c.name.toLowerCase().includes(q));
  },
};
