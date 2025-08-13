import { Component, OnInit } from '@angular/core';
import { faSun, faMoon, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { ThemeService } from '../../services/theme.service';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
import {faEarthAmerica} from "@fortawesome/free-solid-svg-icons/faEarthAmerica";

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  protected readonly sunIcon = faSun;
  protected readonly moonIcon = faMoon;
  protected readonly menuIcon = faBars;
  protected readonly closeIcon = faXmark;
  protected readonly faEarthAmerica = faEarthAmerica;

  isDarkMode = false;
  currentLang: Language = 'en';
  translations = translations;
  menuOpen = false;

  navLinks = [
    { section: 'home', label: 'home' },
    { section: 'experience', label: 'experience' },
    { section: 'budget', label: 'budgetProject' },
    { section: 'contabilizar', label: 'contabilizarProject' },
    { section: 'contratos', label: 'contratosProject' }
  ];

  constructor(
    private themeService: ThemeService,
    private languageService: LanguageService
  ) { }

  ngOnInit(): void {
    this.themeService.getDarkMode().subscribe(isDark => {
      this.isDarkMode = isDark;
    });

    this.languageService.getLanguage().subscribe(lang => {
      this.currentLang = lang;
    });
  }

  toggleTheme(): void {
    this.themeService.toggleDarkMode();
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
