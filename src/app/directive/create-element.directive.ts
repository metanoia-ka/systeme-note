import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreateElement]'
})
export class CreateElementDirective {

  constructor(
    private renderer: Renderer2,
    private el: ElementRef
  ) { }

  createElement() {
    const div = this.renderer.createElement('div');
    const text = this.renderer.createText('Ceci est un élément dynamique!');
    this.renderer.appendChild(div, text);
    this.renderer.appendChild(this.el.nativeElement, div);
  }

}
