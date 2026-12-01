import { Component, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddBook } from './add-book/add-book';
import { DeleteBook } from './delete-book/delete-book';
import { UpdateBook } from './update-book/update-book';
import { User_Sign_In } from './user_sign_in/user_sign_in';
import { SearchBook } from './search-book/search-book';
import { StockAvail } from './stock-avail/stock-avail';
import { Buttons } from './buttons/buttons';
import { FormsModule } from '@angular/forms';
import { InvalidComponent } from './invalid-component/invalid-component';
import { ViewAllBook } from './view-all-book/view-all-book';
import { Admin_Sign_In } from './admin_sign_in/admin_sign_in';
import { Service } from './Services/service';
import { Profile } from './profile/profile';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
            AddBook,
            DeleteBook,
            UpdateBook,
            User_Sign_In,
            SearchBook,
            StockAvail,
            FormsModule,
            Buttons,
            InvalidComponent,
            ViewAllBook,
            Admin_Sign_In,
            Profile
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
  { name: '🗑 DELETE ADMIN' , path:''},
  { name: '➕ ADD BOOK', path: '/add-book' },
  { name: '✏ UPDATE BOOK', path: '/update-book' },
  { name: '🗑 DELETE BOOK', path: '/delete-book' },
  { name: '🔍 SEARCH BOOK', path: '/search-book'},
  { name: '📚 VIEW ALL BOOKS' , path: '/view-all-book'},
  { name: '📦 STOCK AVAILABILITY', path: '/stock-avail'},
  { name: '↪LOG OUT', path: '/log-out' }
 ]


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
