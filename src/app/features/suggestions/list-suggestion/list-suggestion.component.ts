import { Component, OnInit, DoCheck } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent implements OnInit, DoCheck {
  searchText: string = '';
  searchCategory: string = '';
  favorites: Suggestion[] = [];
  suggestions: Suggestion[] = [];
  filteredSuggestions: Suggestion[] = [];

  // ✅ Données initiales (optionnel, si tu veux des exemples au démarrage)
  private initialSuggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      likes: 0
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer les réservations en ligne.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      likes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Programme de récompenses pour motiver les employés.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      likes: 0
    },
    {
      id: 4,
      title: 'Moderniser linterface utilisateur',
      description: 'Refonte complète de lUI.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      likes: 0
    },
    {
      id: 5,
      title: 'Formation en sécurité informatique',
      description: 'Formation sur les bonnes pratiques de sécurité.',
      category: 'Formation',
      date: new Date('2025-02-05'),
      status: 'acceptee',
      likes: 0
    }
  ];

  ngOnInit(): void {
    this.loadSuggestions();
  }

  // ✅ Charger les suggestions depuis localStorage
  loadSuggestions(): void {
    const stored = localStorage.getItem('suggestions');
    
    if (stored) {
      // Si des suggestions existent dans localStorage, les charger
      this.suggestions = JSON.parse(stored);
    } else {
      // Sinon, initialiser avec les données par défaut
      this.suggestions = [...this.initialSuggestions];
      localStorage.setItem('suggestions', JSON.stringify(this.suggestions));
    }
    
    this.filterSuggestions();
  }

  // ✅ Filtrer les suggestions
  filterSuggestions(): void {
    this.filteredSuggestions = this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) &&
      s.category.toLowerCase().includes(this.searchCategory.toLowerCase())
    );
  }

  // ✅ Détecte les changements dans searchText et searchCategory
  ngDoCheck(): void {
    this.filterSuggestions();
  }

 likeSuggestion(s: Suggestion): void {
  console.log('Suggestion cliquée:', s);
  console.log('Toutes les suggestions:', this.suggestions);
  
  const index = this.suggestions.findIndex(sug => sug.id === s.id);
  console.log('Index trouvé:', index);
  
  if (index !== -1) {
    this.suggestions[index].likes = (this.suggestions[index].likes || 0) + 1;
    localStorage.setItem('suggestions', JSON.stringify(this.suggestions));
    this.filterSuggestions();
  }
}

  // ✅ Ajouter aux favoris
  addToFavorites(s: Suggestion): void {
    if (!this.favorites.find(fav => fav.id === s.id)) {
      this.favorites.push(s);
    }
  }
}