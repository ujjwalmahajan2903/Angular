import { Component, inject, OnInit, signal } from '@angular/core';
import { Todoservice } from '../services/todos';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit{
  todoservice =inject(Todoservice);
  todoItem = signal<Array<Todo>>([]); 

  ngOnInit() : void{
    this.todoservice.getTodosFromApi().pipe(
      catchError((err) => {
        console.log(err);
        throw err;
      })
    )
    .subscribe((todos) => {
      this.todoItem.set(todos);
    })
  }
}
