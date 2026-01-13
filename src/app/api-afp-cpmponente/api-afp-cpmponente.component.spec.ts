import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiAfpCpmponenteComponent } from './api-afp-cpmponente.component';

describe('ApiAfpCpmponenteComponent', () => {
  let component: ApiAfpCpmponenteComponent;
  let fixture: ComponentFixture<ApiAfpCpmponenteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApiAfpCpmponenteComponent]
    });
    fixture = TestBed.createComponent(ApiAfpCpmponenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
