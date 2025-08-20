import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homapage } from './homapage';

describe('Homapage', () => {
  let component: Homapage;
  let fixture: ComponentFixture<Homapage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homapage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Homapage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
