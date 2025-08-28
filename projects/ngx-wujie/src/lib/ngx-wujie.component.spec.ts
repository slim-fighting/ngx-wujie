import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxWujieComponent } from './ngx-wujie.component';

describe('NgxWujieComponent', () => {
  let component: NgxWujieComponent;
  let fixture: ComponentFixture<NgxWujieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxWujieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxWujieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
