// resizable.directive.ts
import { Directive, ElementRef, Renderer2, HostListener, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appResizable]'
})
export class ResizeTableDirective implements AfterViewInit {
  private startX = 0;
  private startWidth = 0;
  private resizableElement!: HTMLElement;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    const headers = this.el.nativeElement.querySelectorAll('th');
    headers.forEach((header: HTMLElement) => {
      const resizer = this.renderer.createElement('span');
      this.renderer.addClass(resizer, 'resize-handle');
      this.renderer.setStyle(resizer, 'width', '5px');
      this.renderer.setStyle(resizer, 'height', '100%');
      this.renderer.setStyle(resizer, 'position', 'absolute');
      this.renderer.setStyle(resizer, 'right', '0');
      this.renderer.setStyle(resizer, 'top', '0');
      this.renderer.setStyle(resizer, 'cursor', 'col-resize');
      this.renderer.appendChild(header, resizer);

      this.renderer.listen(resizer, 'mousedown', (event: MouseEvent) => this.onMouseDown(event, header));
      this.renderer.setStyle(header, 'position', 'relative'); // Ensure header is positioned correctly for the resizer
    });
  }

  onMouseDown(event: MouseEvent, header: HTMLElement) {
    this.startX = event.pageX;
    this.startWidth = header.offsetWidth;
    this.resizableElement = header;
    document.addEventListener('mousemove', this.onMouseMove);
    document.addEventListener('mouseup', this.onMouseUp);
    event.preventDefault();
  }

  onMouseMove = (event: MouseEvent) => {
    const offset = event.pageX - this.startX;
    const newWidth = this.startWidth + offset;
    this.renderer.setStyle(this.resizableElement, 'width', `${newWidth}px`);
  };

  onMouseUp = () => {
    document.removeEventListener('mousemove', this.onMouseMove);
    document.removeEventListener('mouseup', this.onMouseUp);
  };
}
