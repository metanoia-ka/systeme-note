import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-dynamic-delete-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <button (click)="addTemplate()">Ajouter Template Dynamique</button>
      <button (click)="deleteTemplate()">Supprimer Template Dynamique</button>
    </div>
    <ng-template #template>
        <p>Ceci est un template dynamique que nous allons pouvoir supprimer !</p>
    </ng-template>
  `,
  styles: ``
})
export class DynamicDeleteTemplateComponent {

  @ViewChild('template', { read: TemplateRef}) template!: TemplateRef<any>;

  constructor(
    private viewContainerRef: ViewContainerRef
  ) {}

  addTemplate() {
    this.viewContainerRef.createEmbeddedView(this.template);
  }

  deleteTemplate() {
    this.viewContainerRef.clear();
  }
}
