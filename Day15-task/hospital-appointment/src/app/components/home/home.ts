import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  hospitalName = 'LifeCare Hospital';

  description =
    'Providing quality healthcare with experienced specialists, ' +
    'modern facilities and patient-focused treatment.';

  hospitalImage =
    'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1200&q=85';

  constructor(private router: Router) {}

  bookAppointment(): void {
    this.router.navigate(['/appointments']);
  }
}
