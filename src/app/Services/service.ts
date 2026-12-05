import { inject, Injectable, signal } from '@angular/core';
import { Add_Book_Details, Book_Details, Jwt_Response, User_Credentials, Whole_Stock, Forgot, Send_Password_Token, Admin } from '../../Model';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Service 
{
  private http = inject(HttpClient);
  private bookUrl = 'https://localhost:7250/api/Books';
  private stockUrl = 'https://localhost:7250/api/Stock';
  private loginUrl = 'https://localhost:7250/api/User_Credentials_/login';
  private user_sign_in_Url = 'https://localhost:7250/api/User_Credentials_/user';
  private admin_sign_in_Url = 'https://localhost:7250/api/User_Credentials_/admin';
  private forgotUrl = 'https://localhost:7250/api/User_Credentials_/forgot-password';
  private resetUrl = 'https://localhost:7250/api/User_Credentials_/reset-password';

  private _stockApi = signal<Whole_Stock | null> (null);
  readonly stockApi = this._stockApi.asReadonly();

  private _bookApi = signal<Book_Details[]> ([]);
  readonly bookApi = this._bookApi.asReadonly();
  //Backend Link And Storing All Books In The Signal...And Stock Report In The Signal...
  
  private _checkLogIn = signal(localStorage.getItem('Token') !== null);
  readonly checkLogIn = this._checkLogIn.asReadonly();
  //Manipulating The UI Based On The User LogIn Status...

  private router = inject (Router);
  //For Component Navigtion...
//===================================================================================================================

constructor()
{
  window.addEventListener('storage', (event) =>
  {
    if(event.key === 'Token' && event.newValue === null)
    {
      this._checkLogIn.set(false);
      this.router.navigate(['/user_sign_in']);
      return ;
    }
  });
}
//To Clear The Tab1 Login Status From Tab
//===================================================================================================================

updateLoginStatus()
{
  localStorage.removeItem('Token');
  this._checkLogIn.set(false);
  this.router.navigate(['/user_sign_in']);
  return ;
}

//===================================================================================================================

  getBooks()
  {
    return this.http.get<Book_Details[]>(this.bookUrl).subscribe(
      {
        next : (data) =>
        {
          return this._bookApi.set(data);
        },
        error : (err) =>
        {
          return alert("Unable To Fetch The Books!❌");
        }
    }
    )  
  }

//Getting All Books From The Backend...
//===================================================================================================================

addBook(new_Book: Add_Book_Details)
{
  const token = localStorage.getItem('Token');
  if(!token)
  {
    alert("Can't Find The Token!");
    this.router.navigate(['/user_sign_in']);
    return null;
  }
  return this.http.post<Add_Book_Details>(this.bookUrl,new_Book,
    {
      headers: 
      {
        Authorization: `Bearer ${token}`
      }
    }
  );
}
//Adding Book To The Backend With The Bearer Token...
//===================================================================================================================

  getBookby_Id(find_Book : number)
  {
   return this.http.post<Book_Details>(`${this.bookUrl}/read/${find_Book}`,{});
  }

//Getting The Book By The Id...  
//===================================================================================================================
  
deleteBookby_Id(delete_book : number)
  {
    const confirmation = confirm("⚠️ Are You Sure You Want To Delete This Book?");
    if (confirmation) 
    {
     const token = localStorage.getItem('Token');
     if(!token)
     {
      alert("Can't Find The Token!");
      this.router.navigate(['/user_sign_in']);
      return null;
     }
      return this.http.post(`${this.bookUrl}/delete/${delete_book}`,{},
      {
        headers:
        {
          Authorization: `Bearer ${token}`
        }
      });  
    }
    else
    {
      alert("❌ Book Deletion Cancelled.");
      return null;
    }
    
  }

//Deleting The Book By The Id...
//===================================================================================================================

  updateBookby_Id (update_book : Add_Book_Details)
  {
    const confirmation = confirm("⚠️ Are You Sure You Want To Update This Book?");
    if (confirmation) 
    {
     const token = localStorage.getItem('Token');
     if(!token)
     {
      alert("Can't Find The Token!");
      this.router.navigate(['/user_sign_in']);
      return null;
     }
      return this.http.put(`${this.bookUrl}/${update_book.book_Id}`,update_book,
      {
        headers:
        {
          Authorization: `Bearer ${token}`
        }
      });
    }
    else
    {
     alert("❌ Book Updation Cancelled.");
     return null;
    }
  }

//Updating The Book By The Id...
//=================================================================================================================== 

wholeStock()
{
  return this.http.get<Whole_Stock>(this.stockUrl).subscribe({
   next : (data) =>
   {
    return this._stockApi.set(data);
   },
   error : (err) =>
   {
    return alert("Unable To Fetch The Stock!❌");
   }
  })
}

//Fetching The Whole Report...
//===================================================================================================================

 newUser(new_user : User_Credentials)
 {
  return this.http.post<User_Credentials>(this.user_sign_in_Url,new_user);
 }

//For New User
//====================================================================================================================

alreadyUser(already_user : User_Credentials)
{
 return this.http.post<Jwt_Response>(this.loginUrl,already_user).subscribe({
      next : (data) =>
      {
        localStorage.setItem('Token',data.token);
        this._checkLogIn.set(true);
        alert("User Founded Successfully!✅");
        return this.router.navigate(['/profile']);
      },
      error : (err) =>
      {
        return alert("User Not Found! Or Incorrect Password!❌");
      }
    });
}

//For Existing User
//====================================================================================================================

logOut()
{
  const confirmation = confirm("⚠️ Are You Sure You Want To Log Out From Your Account?");
    if (confirmation) 
    {
      localStorage.removeItem('Token');
      this._checkLogIn.set(false);
      alert("Logged Out Successfully!✅");
      return this.router.navigate(['user_sign_in']); 
    }
    else
    {
      return alert("❌ Log Out Cancelled.");
    }
}
//For Log Out
//====================================================================================================================

forgot_User(forgot_password : Forgot)
{
  this.http.post(this.forgotUrl, forgot_password, { responseType: 'text' }).subscribe({
    next : (data) =>
    {
      return alert("User Founded!");
    },
    error : (err) =>
    {
      return alert("User Not Founded!");
    }
  })
}
//For Forgot Password
//====================================================================================================================

reset_User(reset_password: Send_Password_Token)
{
  this.http.post(this.resetUrl, reset_password, {responseType: 'text'}).subscribe({

    next: (data) =>
    {
      alert("Password Reseted Successfully!✅");

      sessionStorage.removeItem("Reset_Mode");
      sessionStorage.removeItem("Reset_Token");
      
      this.updateLoginStatus();
    },

    error: (err) =>
    {
      alert("Password Reset Unsuccessful! Or Session Expired!❌");
      sessionStorage.removeItem('Reset_Mode');
      sessionStorage.removeItem('Reset_Token');
      
      this.updateLoginStatus();
    }

  });
}
//For Reset Password
//====================================================================================================================

admin_Sign_Up(Admin_Credentials : Admin)
{
  const token = localStorage.getItem('Token');
    if(!token)
    {
      alert("Can't Find The Token!");
      this.router.navigate(['/user_sign_in']);
      return null;
    }

   return this.http.post<Admin>(this.admin_sign_in_Url,Admin_Credentials,
   {
    headers :
    {
      Authorization : `Bearer ${token}`
    }
   });
}
//For New Admin Sign Up
//====================================================================================================================

}