import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorSingleCardComponent } from './doctor-single-card.component';

describe('DoctorSingleCardComponent', () => {
  let component: DoctorSingleCardComponent;
  let fixture: ComponentFixture<DoctorSingleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorSingleCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorSingleCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
