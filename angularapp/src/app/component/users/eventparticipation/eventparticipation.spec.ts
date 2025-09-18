import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eventparticipation } from './eventparticipation';

describe('Eventparticipation', () => {
  let component: Eventparticipation;
  let fixture: ComponentFixture<Eventparticipation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eventparticipation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Eventparticipation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
