import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-approve-account-deletion',
  imports: [DatePipe],
  templateUrl: './approve-account-deletion.html',
  styleUrl: './approve-account-deletion.css',
})
export class ApproveAccountDeletion 
{
  email_address = 'ManojKumar20@gmail.com';
  role = 'User';
  date = Date.now();
  status = 'Pending';

  approve()
  {
    alert("Account Deletion Request Approved!✅");
  }

  reject()
  {
    alert("Account Deletion Request Deleted!❌");
  }
}
