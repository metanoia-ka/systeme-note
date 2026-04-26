import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TooltipDirective } from '../../directive/tooltip.directive';

@Component({
  selector: 'app-scroll-text',
  standalone: true,
  imports: [CommonModule, TooltipDirective],
  template: `
    <p appTooltip>
      scroll-text works! / This text will scroll when you hover over it! 
    </p>
  `,
  styles: ``
})
export class ScrollTextComponent {

}
