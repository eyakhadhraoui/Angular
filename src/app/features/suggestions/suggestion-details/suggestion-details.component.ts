import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {
  id!: number;
  suggestion: Suggestion | null = null;
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.id = Number(params['id']);
      this.loadSuggestionDetails();
    });
  }

  loadSuggestionDetails(): void {
    this.isLoading = true;
    this.suggestionService.getSuggestionById(this.id).subscribe({
      next: (data) => {
        this.suggestion = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.errorMessage = 'Suggestion introuvable';
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/suggestions']);
  }

  updateSuggestion(): void {
    this.router.navigate(['/suggestions/update', this.id]);
  }

  deleteSuggestion(): void {
    if (confirm('Voulez-vous vraiment supprimer cette suggestion ?')) {
      this.suggestionService.deleteSuggestion(this.id).subscribe({
        next: () => {
          console.log('Suggestion supprimée avec succès');
          this.router.navigate(['/suggestions']);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Impossible de supprimer la suggestion');
        }
      });
    }
  }
}