import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConflictStrategies } from './conflict-strategies';

describe('ConflictStrategies', () => {
  let component: ConflictStrategies;
  let fixture: ComponentFixture<ConflictStrategies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConflictStrategies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConflictStrategies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
