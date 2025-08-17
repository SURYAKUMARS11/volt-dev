import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
   ngOnInit() {
    window.scrollTo(0, 0);

  }

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/settings']);
  }
}