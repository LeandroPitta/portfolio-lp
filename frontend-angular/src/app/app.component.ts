import { Component, OnInit } from '@angular/core';
import { LanguageService, Language } from './services/language.service';
import { translations } from './i18n/translations';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Leandro Pitta - Portfolio';
  currentLang: Language = 'en';
  translations = translations;
  
  constructor(private languageService: LanguageService) {}
  
  ngOnInit(): void {
    this.languageService.getLanguage().subscribe(lang => {
      this.currentLang = lang;
    });
  }
}
