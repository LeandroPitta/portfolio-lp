import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'en' | 'pt-br';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private language = new BehaviorSubject<Language>('en');

  constructor() {

    document.documentElement.lang = 'en';
  }

  getLanguage(): Observable<Language> {
    return this.language.asObservable();
  }

  getCurrentLanguage(): Language {
    return this.language.value;
  }

  setLanguage(lang: Language): void {
    this.language.next(lang);
    document.documentElement.lang = lang;
  }

  toggleLanguage(): void {
    const newLang = this.language.value === 'en' ? 'pt-br' : 'en';
    this.setLanguage(newLang);
  }
}
