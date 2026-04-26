import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { HighlightDirective } from '../../directive/highlight.directive';
import { AlertDirective } from '../../directive/alert.directive';
import { ConfirmationDirective } from '../../directive/confirmation.directive';

@Component({
  selector: 'app-async-pipe-demo',
  standalone: true,
  imports: [CommonModule, HighlightDirective, AlertDirective, ConfirmationDirective],
  template: `
    <p appHighlight>
      async-pipe-demo works! {{ message$ | async }}
    </p>
    <button appAlert>Cliquer ici pour voir !</button>
    <button appConfirmation>Cliquer ici pour confirmer !</button>
  `,
  styles: ``
})
export class AsyncPipeDemoComponent {
  message$ : Observable<string>;

  constructor() {
    this.message$ = of('Données chargées avec async pipe!').pipe(
      delay(2000)
    );
  }
}
