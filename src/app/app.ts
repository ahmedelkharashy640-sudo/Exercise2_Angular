import { CommonModule } from '@angular/common';
import { Component, HostBinding, signal } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

  @HostBinding("attr.data-role")
  role = "admin";
}

