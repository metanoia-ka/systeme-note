import { Component } from '@angular/core';
import { SlugifyPipe } from "../../pipe/slugify.pipe";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-slugify',
  standalone: true,
  imports: [SlugifyPipe, CommonModule],
  template: `
    <p>
    Texte original : {{ 'Hello World, Angular!' }}
    </p>
    <p>Slugifié : {{ 'Hello World, Angular!' | slugify }}</p>
  `,
  styles: ``
})
export class SlugifyComponent {

}
