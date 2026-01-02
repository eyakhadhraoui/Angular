import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListSuggestionComponent } from './list-suggestion/list-suggestion.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form.component';

const routes: Routes = [
  { path: '', component: ListSuggestionComponent },
  { path: 'add', component: SuggestionFormComponent },           // ✅ /suggestions/add
  { path: 'new', component: SuggestionFormComponent },           // ✅ /suggestions/new (alias)
  { path: 'update/:id', component: SuggestionFormComponent },    // ✅ /suggestions/update/123
  { path: ':id', component: SuggestionDetailsComponent }         // ✅ /suggestions/123
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule { }