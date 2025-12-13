import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecorridosHechosComponent } from './recorridos-hechos.component';

describe('RecorridosHechosComponent', () => {
  let component: RecorridosHechosComponent;
  let fixture: ComponentFixture<RecorridosHechosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecorridosHechosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecorridosHechosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
