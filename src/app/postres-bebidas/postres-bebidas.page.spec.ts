import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostresBebidasPage } from './postres-bebidas.page';

describe('PostresBebidasPage', () => {
  let component: PostresBebidasPage;
  let fixture: ComponentFixture<PostresBebidasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PostresBebidasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
