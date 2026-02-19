import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Idoctor } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  BASE_URL: string = environment.BASE_URL

  DOC_URL: string = `${this.BASE_URL}/doctor.json`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<Idoctor[]> {
    return this._http.get<Idoctor[]>(this.DOC_URL).pipe(
      map((obj: any) => {
        let docArr: Idoctor[] = []
        for (const key in obj) {
          docArr.push({
            ...obj[key],
            id: key
          })
        }
        return docArr
      })
    )
  }

  fetchById(id: string): Observable<Idoctor> {
    let URL = `${this.BASE_URL}/doctor/${id}.json`
    return this._http.get<Idoctor>(URL)
  }

  onAdd(doc: Idoctor): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(this.DOC_URL, doc)
  }

  onRemove(id: string): Observable<string> {
    let URL = `${this.BASE_URL}/doctor/${id}.json`
    return this._http.delete<string>(URL)
  }

  onUpdate(doc: Idoctor): Observable<Idoctor> {
    let URL = `${this.BASE_URL}/doctor/${doc.id}.json`
    return this._http.patch<Idoctor>(URL, doc)
  }

}
