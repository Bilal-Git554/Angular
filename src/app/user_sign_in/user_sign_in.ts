import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Service } from '../Services/service';
import { User_Credentials } from '../Model/Model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user_sign_in',
  imports: [ReactiveFormsModule],
  templateUrl: './user_sign_in.html',
  styleUrl: './user_sign_in.css'
})
export class User_Sign_In
{ 
  switchSign : boolean = false ;
  form = inject(FormBuilder);
  service = inject(Service);
  router = inject(Router);
  show_Password = false;


  Sign_In_Up = this.form.group({
    user_Email : this.form.control('',[Validators.email,Validators.required,Validators.pattern(/^[a-zA-Z0-9._%+-]+@(gmail|yahoo|email)\.com$/)]),
    user_Password : this.form.control('',[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/)])
  })



  Already_User()
  {
    this.switchSign = true ;
    this.Sign_In_Up.reset();
  }


  Already_User_Submit()
  {

    this.service.alreadyUser(this.Sign_In_Up.value as User_Credentials);
    this.Sign_In_Up.reset();
  }




  New_User()
  {
    this.switchSign = false ;
    this.Sign_In_Up.reset();
  }

  New_User_Submit()
  {
     this.service.newUser(this.Sign_In_Up.value as User_Credentials).subscribe(
      {
        next : (data) =>
        {
          alert("Signed Up Successfully!✅. Please Sign In By Clicking The Already User Button!");
        },
        error : (err) =>
        {
          alert("Sign Up Unsuccessful! Or User Already Exixts!❌");
        }
      });
    this.Sign_In_Up.reset();
  }

  
  forgot_password()
  {
    alert("Redirecting To Forgot Password Page!🤷");
    this.router.navigate(['/forgot-password']);
  }

  toggle_Password()
  {
    this.show_Password = !this.show_Password;
  }

}
