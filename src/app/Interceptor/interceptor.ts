import { HttpInterceptorFn }  from '@angular/common/http';

export const interceptor: HttpInterceptorFn = (req, next) =>
{
    const token = localStorage.getItem('Token');

    if(token)
    {
      const modifiedReq = req.clone({
        setHeaders :
        {
            Authorization : `Bearer ${token}`
        }
      });

        return next(modifiedReq);
    }

      return next(req);    
}