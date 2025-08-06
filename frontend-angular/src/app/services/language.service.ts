import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'en' | 'pt-br';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private language = new BehaviorSubject<Language>('en');

  constructor() {

    const savedLanguage = this.getCookie('language');

    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'pt-br')) {
      this.setLanguage(savedLanguage as Language);
    } else {
      document.documentElement.lang = 'en';
    }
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
    this.setCookie('language', lang, 30);
  }

  private setCookie(name: string, value: string, days: number): void {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
  }

  private getCookie(name: string): string {
    const cookieName = name + "=";
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      let cookie = cookies[i].trim();
      if (cookie.indexOf(cookieName) === 0) {
        return cookie.substring(cookieName.length, cookie.length);
      }
    }
    return "";
  }

  toggleLanguage(): void {
    const newLang = this.language.value === 'en' ? 'pt-br' : 'en';
    this.setLanguage(newLang);
  }
}
