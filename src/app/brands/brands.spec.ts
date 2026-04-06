import { TestBed } from '@angular/core/testing';
import { Brands } from './brands';

describe('Brands', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Brands]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Brands);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});