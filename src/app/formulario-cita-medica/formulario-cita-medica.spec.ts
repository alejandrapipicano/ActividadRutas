import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioCitaMedica } from './formulario-cita-medica';

describe('FormularioCitaMedica', () => {
  let component: FormularioCitaMedica;
  let fixture: ComponentFixture<FormularioCitaMedica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioCitaMedica],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioCitaMedica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
