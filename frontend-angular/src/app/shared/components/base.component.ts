import { Component, OnInit, OnDestroy, ElementRef, Directive } from '@angular/core';
import { LanguageService, Language } from '../../services/language.service';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { translations } from '../../i18n/translations';
import { Subscription } from 'rxjs';

@Directive()
export abstract class BaseComponent implements OnInit, OnDestroy {
  currentLang: Language = 'en';
  translations = translations;
  protected langSubscription!: Subscription;

  constructor(
    protected languageService: LanguageService,
    protected scrollAnimationService: ScrollAnimationService
  ) {}

  ngOnInit(): void {
    this.setupLanguageSubscription();
    this.setupScrollAnimation();
    this.onComponentInit();
  }

  ngOnDestroy(): void {
    if (this.langSubscription) {
      this.langSubscription.unsubscribe();
    }
    this.scrollAnimationService.unobserveAll();
    this.onComponentDestroy();
  }

  private setupLanguageSubscription(): void {
    this.langSubscription = this.languageService.getLanguage().subscribe(lang => {
      this.currentLang = lang;
      this.onLanguageChange(lang);
    });
  }

  protected setupScrollAnimation(): void {
    setTimeout(() => {
      const elements = this.getAnimationElements().filter(el => el);
      if (elements.length > 0) {
        this.scrollAnimationService.setupStaggeredAnimation(elements, 200, {
          threshold: 0.2,
          rootMargin: '0px 0px -100px 0px'
        });
      }
    }, 100);
  }

  protected abstract getAnimationElements(): ElementRef[];

  protected onComponentInit(): void {}
  protected onComponentDestroy(): void {}
  protected onLanguageChange(lang: Language): void {}
}
