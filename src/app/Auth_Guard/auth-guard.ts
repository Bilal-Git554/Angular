import { CanActivateFn, Router } from '@angular/router';
import { Service } from '../Services/service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const service = inject(Service);
  const router = inject(Router);

  const resetMode = sessionStorage.getItem('Reset_Mode');
  const token = sessionStorage.getItem('Reset_Token');

  if (resetMode === 'true') 
  {
    if(token)
    {
      return router.parseUrl(`/reset-password?token=${encodeURIComponent(token)}`);
    }

    sessionStorage.removeItem('Reset_Mode');
    sessionStorage.removeItem('Reset_Token');
    service.updateLoginStatus();
  }//Dedicated Only For The Reset-Password


  if (service.checkLogIn()) 
  {
    return true;
  }

  return router.parseUrl('/user_sign_in');
};