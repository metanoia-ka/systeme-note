import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTooltip]'
})
export class TooltipDirective {

  private tooltip!: HTMLElement;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) { }

  @HostListener('mouseenter') onMouseEnter() {
    this.tooltip = this.renderer.createElement('span');
    this.renderer.addClass(this.tooltip, 'tooltip');
    const text = this.renderer.createText('This is a tooltip');
    this.renderer.appendChild(this.tooltip, text);
    this.renderer.appendChild(this.el.nativeElement, this.tooltip);
  }

  @HostListener('mouseout') onMouseOut() {
    this.renderer.removeChild(this.el.nativeElement, this.tooltip);
  }

}
