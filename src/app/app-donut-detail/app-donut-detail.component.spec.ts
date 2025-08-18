import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppDonutDetailComponent } from './app-donut-detail.component';

describe('AppDonutDetailComponent', () => {
  let component: AppDonutDetailComponent;
  let fixture: ComponentFixture<AppDonutDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppDonutDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppDonutDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
