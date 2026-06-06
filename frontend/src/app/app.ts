import { Component } from '@angular/core';
// Import the child component. 
// Note: If that file is also named item-list.ts (not item-list.component.ts), adjust the path!
import { ItemListComponent } from './components/item-list/item-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemListComponent], 
  templateUrl: './app.html',    // Changed from app.component.html
  styleUrl: './app.css'         // Changed from app.component.css
})
export class AppComponent {
  title = 'frontend';
}