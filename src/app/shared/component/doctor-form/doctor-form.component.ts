import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Idoctor } from '../../model/data';
import { DoctorService } from '../../services/doctor.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-doctor-form',
  templateUrl: './doctor-form.component.html',
  styleUrls: ['./doctor-form.component.scss']
})
export class DoctorFormComponent implements OnInit {

  doctorId!: string
  doctorForm!: FormGroup
  isIneditMode: boolean = false
  constructor(private _doctor: DoctorService,
    private _router: Router,
    private _routes: ActivatedRoute,
    private _service: DoctorService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patchdata()
  }

  createForm() {

    this.doctorForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      phone: new FormControl(null, [Validators.required]),
      hospital: new FormControl(null, [Validators.required]),
      specialization: new FormControl(null, [Validators.required]),
    })
  }

  onAdd() {
    if (this.doctorForm.valid) {
      let createObJ: Idoctor = this.doctorForm.value
      this._doctor.onAdd(createObJ).subscribe({
        next: data => {
          this._router.navigate([''])
          this._snackBar.snackBar(`Doctor Added SuccessFully`)
        }
      })
    }
  }

  patchdata() {
    this.doctorId = this._routes.snapshot.params['id']
    if (this.doctorId) {
      this._service.fetchById(this.doctorId).subscribe(res => {
        this.doctorForm.patchValue(res)
        this.isIneditMode = true
      })
    }
  }

  onUpdate() {
    if (this.doctorForm.valid) {
      let createObj: Idoctor = {
        ...this.doctorForm.value,
        id: this.doctorId
      }
      this._service.onUpdate(createObj).subscribe(res => {
        this._router.navigate(['/'])
        this._snackBar.snackBar(`Doctor Updated SuccessFully`)
      })
    }
  }

}
