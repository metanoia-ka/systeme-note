import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-dynamic-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-template #template>
      <p>Ce contenu est dynamique !</p>
    </ng-template>
    <button (click)="addTemplate()">Ajouter template</button>
    
  `,
  styles: ``
})
export class DynamicTemplateComponent {

  @ViewChild('template') template!: TemplateRef<any>

  constructor(
    private viewContainer: ViewContainerRef
  ) {}

  addTemplate() {
    this.viewContainer.createEmbeddedView(this.template);
  }
}
