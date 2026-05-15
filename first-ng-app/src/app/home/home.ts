import { Component, input, signal } from '@angular/core';
import { Greetings } from '../components/greetings/greetings';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greetings,Counter],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  homemessage = signal('hello from home!');

  KeyUpHandler(event : KeyboardEvent) {
    console.log(`user pressed the ${event.key} key`);
  }
}
