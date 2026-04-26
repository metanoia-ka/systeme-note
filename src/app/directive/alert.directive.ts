import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appAlert]'
})
export class AlertDirective {

  @HostListener('click') onClick() {
    alert('Élément cliqué !');
  }

}
