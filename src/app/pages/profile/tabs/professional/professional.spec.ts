import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalComponent } from './professional.component';

describe('Professional', () => {
  let component: ProfessionalComponent;
  let fixture: ComponentFixture<ProfessionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
