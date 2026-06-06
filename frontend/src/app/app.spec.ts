import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; // Changed 'App' to 'AppComponent'

describe('AppComponent', () => { // Updated description for clarity
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent], // Changed 'App' to 'AppComponent'
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent); // Changed here too
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, frontend');
  });
});
