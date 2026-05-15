import { Directive, effect, input } from '@angular/core';

@Directive({
  selector: '[appHighlightedCompletedTodo]',
})
export class HighlightedCompletedTodo {
  isCompleted = input(false);
  
  constructor() {}
  stylesEffect = effect(() =>{

    
  })
}
