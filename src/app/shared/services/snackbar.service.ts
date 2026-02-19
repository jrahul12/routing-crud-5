import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor() { }

  snackBar(data: string) {
    Swal.fire({
      title: data,
      icon: "success",
    });
  }

  _loader$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)

}
