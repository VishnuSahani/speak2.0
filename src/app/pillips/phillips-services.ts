import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, finalize, map, Observable, shareReplay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PhillipsServices {
  private http = inject(HttpClient)

  private _ipoRequest$: Observable<any> | null = null;

  ipoOrderData: any = null;

  constructor() { }

  getIPO(): Observable<any> {
    if (this._ipoRequest$) {
      return this._ipoRequest$;
    }
    this._ipoRequest$ = this.getAPI(this.ipoListUrl).pipe(
      shareReplay(1),
      finalize(() => {
        this._ipoRequest$ = null;
      })
    );
    return this._ipoRequest$;
  }


  getAPI(url: string) {
    return this.http.get(url).pipe(
      catchError((err: any) => {
        const errMsg = err.message || "Server error occurred";
        return throwError(() => new Error(errMsg))
      })
    )
  }

  // url 
  ipoListUrl = "https://p9livebacktest.phillipcapital.in/openissue";
}
