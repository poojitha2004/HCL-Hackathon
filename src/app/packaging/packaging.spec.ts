import { TestBed } from '@angular/core/testing';
import { Packaging } from './packaging';

describe('Packaging', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Packaging]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Packaging);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});