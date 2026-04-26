import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appConfirmation]'
})
export class ConfirmationDirective {

  @HostListener('click') onConfirmation() {
    const value = confirm('Voulez-vous voir le message de confirmation ?');
    if (value) console.log('Merci !');
  }

}
