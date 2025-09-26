import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DetailsTags } from "./details-tags/details-tags";
import { Tags } from "./tags/tags";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DetailsTags, Tags],
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('painelUser');
}
