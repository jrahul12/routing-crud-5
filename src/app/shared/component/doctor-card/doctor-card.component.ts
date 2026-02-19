import { Component, Input, OnInit } from '@angular/core';
import { Idoctor } from '../../model/data';

@Component({
  selector: 'app-doctor-card',
  templateUrl: './doctor-card.component.html',
  styleUrls: ['./doctor-card.component.scss']
})
export class DoctorCardComponent implements OnInit {

  @Input() doctorObj!: Idoctor[]

  constructor() { }

  ngOnInit(): void {
  }

}
