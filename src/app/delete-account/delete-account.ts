import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-delete-account',
  imports: [ReactiveFormsModule],
  templateUrl: './delete-account.html',
  styleUrl: './delete-account.css',
})
export class DeleteAccount 
{

  router = inject(Router);

  delete_Account = new FormGroup({
    email : new FormControl('',[Validators.email,Validators.required,Validators.pattern(/^[a-zA-Z0-9._%+-]+@(gmail|yahoo|email)\.com$/)])
  })

  deleteAccount()
  {
    
    const confirmation = confirm("⚠️ Are You Sure You Want To Delete Your Account? This Action Cannot Be Undone.");
    if (confirmation) 
    {
      alert("🗑 Your Account Has Been Deleted Successfully.✅");
      console.log("Account Deletion Email: ", this.delete_Account.value.email);
      this.delete_Account.reset();
    }
    else
    {
      alert("❌ Account Deletion Cancelled.");
      this.router.navigate(['/profile']);
    }
  }
  
  cancel()
  {
    this.router.navigate(['/profile']);
  }
}
