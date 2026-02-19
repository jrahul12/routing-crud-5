import { Component, OnInit } from '@angular/core';
import { Idoctor } from '../../model/data';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';
import { DoctorService } from '../../services/doctor.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-doctor-single-card',
  templateUrl: './doctor-single-card.component.html',
  styleUrls: ['./doctor-single-card.component.scss']
})
export class DoctorSingleCardComponent implements OnInit {

  docId!: string
  docObj!: Idoctor

  constructor(private _route: ActivatedRoute,
    private _router: Router,
    private _snackBar: SnackbarService,
    private _service: DoctorService,
    private _matDailog: MatDialog
  ) { }

  ngOnInit(): void {
    this.docId = this._route.snapshot.params['id']
    if (this.docId) {
      this._service.fetchById(this.docId).subscribe(res => {
        this.docObj = res
      })
    }
  }

  onRemove() {
    let Config = new MatDialogConfig()
    Config.data = `Are You Sure You Want Delete ${this.docObj.name}`
    Config.width = '400px'
    Config.disableClose = true

    let Dailog = this._matDailog.open(ConfirmComponent, Config)
    Dailog.afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(this.docId).subscribe(res => {
          this._router.navigate(['/'])
          this._snackBar.snackBar(`Doctor Removed SuccessFully`)
        })
      }
    })
  }

}
