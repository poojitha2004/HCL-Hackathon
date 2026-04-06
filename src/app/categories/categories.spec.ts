import { TestBed } from '@angular/core/testing';
import { Categories } from './categories';

describe('Categories', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Categories]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Categories);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});