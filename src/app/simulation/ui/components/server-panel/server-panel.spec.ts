import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerPanel } from './server-panel';

describe('ServerPanel', () => {
  let component: ServerPanel;
  let fixture: ComponentFixture<ServerPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerPanel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServerPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
