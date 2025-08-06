import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkMode = new BehaviorSubject<boolean>(false);

  constructor() {

    const savedTheme = this.getCookie('theme');

    if (savedTheme) {
      this.setDarkMode(savedTheme === 'dark');
    } else {
      this.setDarkMode(false);
    }
  }

  getDarkMode(): Observable<boolean> {
    return this.darkMode.asObservable();
  }

  setDarkMode(isDark: boolean): void {
    this.darkMode.next(isDark);

    if (isDark) {
      document.body.classList.add('dark-theme');
      this.setCookie('theme', 'dark', 30);
    } else {
      document.body.classList.remove('dark-theme');
      this.setCookie('theme', 'light', 30);
    }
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

  toggleDarkMode(): void {
    this.setDarkMode(!this.darkMode.value);
  }
}
