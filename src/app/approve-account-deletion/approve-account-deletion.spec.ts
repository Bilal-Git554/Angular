import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveAccountDeletion } from './approve-account-deletion';

describe('ApproveAccountDeletion', () => {
  let component: ApproveAccountDeletion;
  let fixture: ComponentFixture<ApproveAccountDeletion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApproveAccountDeletion],
    }).compileComponents();

    fixture = TestBed.createComponent(ApproveAccountDeletion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
