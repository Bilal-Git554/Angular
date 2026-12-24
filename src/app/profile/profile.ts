import { Component } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { OnInit } from '@angular/core';
import { Jwt_Decode } from '../Model/Model';
import { NgClass } from '@angular/common';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { Service } from '../Services/service';

@Component({
  selector: 'app-profile',
  imports: [NgClass],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit
{
  
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  service = inject(Service);

  Email = '';
  Role = '';
  expiry_time = 0;
  countdown = 0;
  display_time = '';
  Status = '';

  ngOnInit()
  {
   const Token = localStorage.getItem('Token');

   if(Token)
    {
      const decode = jwtDecode<Jwt_Decode>(Token);
      this.Email = decode["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];
      this.Role = decode["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      this.Status = "Active";
      this.expiry_time = decode.exp;

      const timer = setInterval(() => {
      this.countdown = (this.expiry_time * 1000) - Date.now();

      if (this.countdown <= 0) {
      clearInterval(timer);
      alert("🔵Session Expired. Please Sign In Again." + "\n" + "You Will Be Redirected To The Login Page.");
      this.service.updateLoginStatus();
      return;
      }

     const minutes = Math.floor(this.countdown / 60000);
     const seconds = Math.floor((this.countdown % 60000) / 1000);

     this.display_time =`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
     this.cdr.detectChanges();
     }, 1000);
    } 
  }

  back()
  {
    this.router.navigate(['/add-book']);
  }

  logout()
  {
    this.router.navigate(['/log-out']);
  }

  requestTodeleteAccount()
  {
    const confirmation = confirm("⚠️ Are You Sure You Want To Delete Your Account? This Action Cannot Be Undone." + 
      "\n" + "You Will Remain Active Until The Authority Approves Your Account Deletion Request.");
    if (confirmation) 
    {
      this.service.deleteAccount()?.subscribe({
        next : (data) =>
        {
          alert("Account Deletion Request Submitted Successfully!✅");
        },
        error : (err) =>
        {
          alert("Account Deletion Request Unsuccessful!❌");
        }
      })
    }
  }  
  
}
