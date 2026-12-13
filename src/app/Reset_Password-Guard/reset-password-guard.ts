import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const resetPasswordGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const token = route.queryParamMap.get('token');

  if(token)
  {
    const confirmation = confirm("🔵You Have Entered The Reset Password Session So Your Previous Log In Session Will Be Logged Out Automatically!");
    if(confirmation)
    {
    localStorage.removeItem('Token');
    sessionStorage.setItem('Reset_Mode', 'true');
    sessionStorage.setItem('Reset_Token', token);
    return true;
    }
    router.navigate(['/user_sign_in']);
    return false; 
  }

  sessionStorage.removeItem('Reset_Mode');
  sessionStorage.removeItem('Reset_Token');

  return router.parseUrl('/invalid-component');
};