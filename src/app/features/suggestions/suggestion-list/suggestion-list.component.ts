import { Component, OnInit, DoCheck } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { Router } from '@angular/router';
import { SuggestionService } from '../../../core/Services/suggestion.service';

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
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.isLoading = true;
    this.suggestionService.getSuggestionsList().subscribe({
      next: (data) => {
        this.suggestions = data;
        this.isLoading = false;
        this.filterSuggestions();
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.errorMessage = 'Impossible de charger les suggestions. Vérifiez que le backend est lancé.';
        this.isLoading = false;
      }
    });
  }

  filterSuggestions(): void {
    this.filteredSuggestions = this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) &&
      s.category.toLowerCase().includes(this.searchCategory.toLowerCase())
    );
  }

  ngDoCheck(): void {
    this.filterSuggestions();
  }

  likeSuggestion(s: Suggestion): void {
    if (s.id && s.likes !== undefined) {
      this.suggestionService.incrementLikes(s.id, s.likes).subscribe({
        next: (updatedSuggestion) => {
          const index = this.suggestions.findIndex(sug => sug.id === s.id);
          if (index !== -1) {
            this.suggestions[index] = updatedSuggestion;
            this.filterSuggestions();
          }
        },
        error: (error) => {
          console.error('Erreur lors de l\'incrémentation des likes:', error);
        }
      });
    }
  }

  deleteSuggestion(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette suggestion ?')) {
      this.suggestionService.deleteSuggestion(id).subscribe({
        next: () => {
          console.log('Suggestion supprimée avec succès');
          this.loadSuggestions();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Impossible de supprimer la suggestion');
        }
      });
    }
  }

  addToFavorites(s: Suggestion): void {
    if (!this.favorites.find(fav => fav.id === s.id)) {
      this.favorites.push(s);
    }
  }

  viewDetails(id: number): void {
    this.router.navigate(['/suggestions', id]);
  }
}