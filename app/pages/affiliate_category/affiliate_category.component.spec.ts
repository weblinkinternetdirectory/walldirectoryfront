import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AffiliateCategoryComponent } from './affiliate_category.component';

describe('AffiliateCategoryComponent', () => {
  let component: AffiliateCategoryComponent;
  let fixture: ComponentFixture<AffiliateCategoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AffiliateCategoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AffiliateCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
