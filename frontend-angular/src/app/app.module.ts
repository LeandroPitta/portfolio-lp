import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { ThemeService } from './services/theme.service';
import { LanguageService } from './services/language.service';
import { ScrollAnimationService } from './services/scroll-animation.service';
import { ToggleComponent } from './shared/components/toggle/toggle.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { BudgetComponent } from './components/budget/budget.component';
import { ContratosComponent } from './components/contratos/contratos.component';
import { ContabilizarComponent } from './components/contabilizar/contabilizar.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    ToggleComponent,
    ExperienceComponent,
    BudgetComponent,
    ContratosComponent,
    ContabilizarComponent
  ],
  imports: [
    BrowserModule,
    FontAwesomeModule,
    CommonModule
  ],
  providers: [ThemeService, LanguageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
