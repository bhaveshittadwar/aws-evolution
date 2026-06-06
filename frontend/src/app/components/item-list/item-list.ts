import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemService, Item } from '../../services/item.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-list.html', // Fixed path
  styleUrl: './item-list.css'      // Fixed path
})
export class ItemListComponent implements OnInit {
  items: Item[] = [];

  constructor(
    private itemService: ItemService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.itemService.getAllItems().subscribe({
      next: (data) => {
        console.log("!!! DEBUG: Data has arrived at the component", data);
        this.items = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to fetch items:', err);
      }
    });
  }
}