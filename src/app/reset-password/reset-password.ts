import { Component, inject, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { Reset, Send_Password_Token } from '../Model/Model';
import { Service } from '../Services/service';

@Component({
  selector: 'app-reset-password',
  imports: [FormsModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword 
{
   routerLink = inject (ActivatedRoute);
   router = inject (Router);
   service = inject (Service);
   show_Password = false;
   show_Confirm_Password = false;

  Urltoken = this.routerLink.snapshot.queryParamMap.get('token');

  @ViewChild ("reset_password") reset ! : NgForm;

  Reset_Password : Reset =
  {
    token :this.Urltoken || '',
    new_Password : '',
    confirm_Password : ''
  }
  

  submit()
  {
    const Sessiontoken = sessionStorage.getItem('Reset_Token');

    const token_password =
    {
      token : this.Reset_Password.token,
      new_Password : this.Reset_Password.new_Password
    };
    
    if(this.Urltoken && Sessiontoken && this.Urltoken === Sessiontoken)
    {
    this.service.reset_User(token_password as Send_Password_Token);
    this.reset.resetForm();
    return null;
    }

    else
    {
      alert("Token Mismatch!❌");
      sessionStorage.removeItem('Reset_Mode');
      sessionStorage.removeItem('Reset_Token');

      this.service.updateLoginStatus();
      return null;
    }
  }

  cancel()
  {
    this.router.navigate(['/user_sign_in']);
  }
}
