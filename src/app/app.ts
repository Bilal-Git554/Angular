import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Buttons } from './buttons/buttons';
import { FormsModule } from '@angular/forms';
import { Service } from './Services/service';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
            FormsModule,
            Buttons
          ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit
{
  service = inject(Service);
  router = inject(Router);

 get routes() 
 {
  const role = this.service.roleFinder();

  if (role === 'Admin') 
  {
    return [
      { name: 'WHO AM I ❓', path: '/profile' },
      { name: '🧑🏻‍💼👩🏻‍💼 ADD NEW ADMIN', path: '/admin_sign_in' },
      { name: '✅ APPROVE ACCOUNT DELETION', path: '/approve-account-deletion' },
      { name: '➕ ADD BOOK', path: '/add-book' },
      { name: '✏ UPDATE BOOK', path: '/update-book' },
      { name: '🗑 DELETE BOOK', path: '/delete-book' },
      { name: '🔍 SEARCH BOOK', path: '/search-book' },
      { name: '📚 VIEW ALL BOOKS', path: '/view-all-book' },
      { name: '📦 STOCK AVAILABILITY', path: '/stock-avail' }
    ];
  }

  if (role === 'User') {
    return [
      { name: 'WHO AM I ❓', path: '/profile' },
      { name: '🔍 SEARCH BOOK', path: '/search-book' },
      { name: '📚 VIEW ALL BOOKS', path: '/view-all-book' },
      { name: '📦 STOCK AVAILABILITY', path: '/stock-avail' }
    ];
  }

  return [];
 }

 ngOnInit() 
 {
  this.toggleDarkMode();
 }


  toggleDarkMode() 
  {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
  }

  toggleLightMode() 
  {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  }
//Bilal
}
