import { Component, OnInit } from '@angular/core';
import { faSun, faMoon, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { ThemeService } from '../../services/theme.service';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
import {faEarthAmerica} from "@fortawesome/free-solid-svg-icons/faEarthAmerica";
import { ToggleOption } from '../../shared';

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

  themeToggleOptions = {
    left: { icon: this.sunIcon, value: false } as ToggleOption,
    right: { icon: this.moonIcon, value: true } as ToggleOption
  };

  languageToggleOptions = {
    left: { text: 'EN', value: 'en' } as ToggleOption,
    right: { text: 'BR', value: 'pt-br' } as ToggleOption
  };

  navLinks = [
    { section: 'home', label: 'home' },
    { section: 'experience', label: 'experience' },
    { section: 'budget', label: 'budgetProject' },
    { section: 'contratos', label: 'contratosProject' },
    { section: 'contabilizar', label: 'contabilizarProject' },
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

  onThemeToggle(checked: boolean): void {
    if (checked !== this.isDarkMode) {
      this.toggleTheme();
    }
  }

  onLanguageToggle(checked: boolean): void {
    const targetLang: Language = checked ? 'pt-br' : 'en';
    if (targetLang !== this.currentLang) {
      this.toggleLanguage();
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
