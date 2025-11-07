import { Directive, ElementRef, inject,HostListener,input } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class Highlight {
  private el=inject(ElementRef);
  appHighlight =input("");

  constructor() {
    // this.el.nativeElement.style.backgroundColor='yellow';
   }

   @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.appHighlight());
  }
  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('');
  }
  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }

}
