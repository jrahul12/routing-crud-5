import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';
import { Idoctor } from '../../model/data';

@Component({
  selector: 'app-doctor-dash',
  templateUrl: './doctor-dash.component.html',
  styleUrls: ['./doctor-dash.component.scss']
})
export class DoctorDashComponent implements OnInit {
  docArr: Idoctor[] = []
  constructor(private _doctor: DoctorService) { }

  ngOnInit(): void {
    this._doctor.fetchAll().subscribe(res => {
      this.docArr = res
    })
  }

}
