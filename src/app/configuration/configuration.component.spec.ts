import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';

import { ConfigurationComponent } from './configuration.component';

describe('ConfigurationComponent', () => {
  let component: ConfigurationComponent;
  let fixture: ComponentFixture<ConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ConfigurationComponent,
        RouterTestingModule   // ✅ Required for routerLink & router-outlet
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // --------------------------------------------------
  // Component creation
  // --------------------------------------------------
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // --------------------------------------------------
  // Template rendering
  // --------------------------------------------------
  it('should render configuration tabs', () => {
    const tabs = fixture.debugElement.queryAll(By.css('.tab'));
    expect(tabs.length).toBe(2);
  });

  // --------------------------------------------------
  // Router links
  // --------------------------------------------------
  it('should have correct routerLink values', () => {
    const links = fixture.debugElement.queryAll(By.css('a.tab'));

    expect(links[0].attributes['routerLink']).toBe('employee');
    expect(links[1].attributes['routerLink']).toBe('department');
  });

  // --------------------------------------------------
  // Router outlet presence
  // --------------------------------------------------
  it('should contain a router-outlet', () => {
    const outlet = fixture.debugElement.query(By.css('router-outlet'));
    expect(outlet).toBeTruthy();
  });
});
