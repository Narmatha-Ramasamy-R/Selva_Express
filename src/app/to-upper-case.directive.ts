import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appToUpperCase]'
})
export class ToUpperCaseDirective {

  constructor(private el: ElementRef) {}
  ngOnInit() {
    console.log("ghfgh ")
  }
  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = this.el.nativeElement as HTMLInputElement;
    input.value = input.value.toUpperCase(); // Convert input to uppercase
    input.dispatchEvent(new Event('input')); // Update the form model
    console.log(":inputr reg")
  }
}
