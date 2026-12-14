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
  title = "Megaruf Bilal K"; 
 
  service = inject(Service);
  router = inject(Router);

 routes = [
  { name: 'WHO AM I ❓', path: '/profile' },
  { name: '🧑🏻‍💼👩🏻‍💼 ADD NEW ADMIN', path: '/admin_sign_in'},
  { name: '➕ ADD BOOK', path: '/add-book' },
  { name: '✏ UPDATE BOOK', path: '/update-book' },
  { name: '🗑 DELETE BOOK', path: '/delete-book' },
  { name: '🔍 SEARCH BOOK', path: '/search-book'},
  { name: '📚 VIEW ALL BOOKS' , path: '/view-all-book'},
  { name: '📦 STOCK AVAILABILITY', path: '/stock-avail'}
 ]


  ngOnInit() 
  {
    this.toggleDarkMode();
    const role = this.service.roleFinder();
    if (role === 'Admin') 
    {
     this.routes = [
      { name: 'WHO AM I ❓', path: '/profile' },
      { name: '🧑🏻‍💼👩🏻‍💼 ADD NEW ADMIN', path: '/admin_sign_in'},
      { name: '➕ ADD BOOK', path: '/add-book' },
      { name: '✏ UPDATE BOOK', path: '/update-book' },
      { name: '🗑 DELETE BOOK', path: '/delete-book' },
      { name: '🔍 SEARCH BOOK', path: '/search-book'},
      { name: '📚 VIEW ALL BOOKS' , path: '/view-all-book'},
      { name: '📦 STOCK AVAILABILITY', path: '/stock-avail'}
     ]
    }

    else if(role === 'User')
    {
      this.routes = [
        { name: 'WHO AM I ❓', path: '/profile' },
        { name: '🔍 SEARCH BOOK', path: '/search-book'},
        { name: '📚 VIEW ALL BOOKS' , path: '/view-all-book'},
        { name: '📦 STOCK AVAILABILITY', path: '/stock-avail'}
      ]
    }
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
