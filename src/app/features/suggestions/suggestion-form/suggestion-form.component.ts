import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;
  isUpdateMode = false;
  id!: number;
  categories = ['Événements', 'Technologie', 'Ressources Humaines', 'Formation', 'Autre'];

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router,
    private actR: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Initialiser le formulaire
    this.suggestionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['', Validators.required],
      status: ['en_attente'],
      likes: [0]
    });

    // Vérifier si on est en mode modification
    this.id = this.actR.snapshot.params['id'];
    if (this.id) {
      this.isUpdateMode = true;
      this.loadSuggestion();
    }
  }

  loadSuggestion(): void {
    this.suggestionService.getSuggestionById(this.id).subscribe({
      next: (data) => {
        this.suggestionForm.patchValue(data);
      },
      error: (error) => {
        console.error('Erreur:', error);
        alert('Impossible de charger la suggestion');
      }
    });
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      if (this.isUpdateMode) {
        // Mode modification
        this.suggestionService.updateSuggestion(this.id, this.suggestionForm.value).subscribe({
          next: () => {
            console.log('Suggestion modifiée avec succès');
            this.router.navigate(['/suggestions']);
          },
          error: (error) => {
            console.error('Erreur:', error);
            alert('Erreur lors de la modification');
          }
        });
      } else {
        // Mode ajout
        this.suggestionService.addSuggestion(this.suggestionForm.value).subscribe({
          next: () => {
            console.log('Suggestion ajoutée avec succès');
            this.router.navigate(['/suggestions']);
          },
          error: (error) => {
            console.error('Erreur:', error);
            alert('Erreur lors de l\'ajout');
          }
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/suggestions']);
  }
}