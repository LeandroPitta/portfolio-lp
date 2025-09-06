import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements OnInit, OnDestroy {
  @ViewChild('experienceSection', { static: true }) experienceSection!: ElementRef;
  @ViewChild('experienceImage', { static: true }) experienceImage!: ElementRef;
  @ViewChild('experienceText', { static: true }) experienceText!: ElementRef;

  currentLang: Language = 'en';
  translations = translations;
  private langSubscription!: Subscription;

  constructor(
    private languageService: LanguageService,
    private scrollAnimationService: ScrollAnimationService
  ) {}

  ngOnInit(): void {
    this.langSubscription = this.languageService.getLanguage().subscribe(lang => {
      this.currentLang = lang;
    });

    this.setupScrollAnimation();
  }

  ngOnDestroy(): void {
    if (this.langSubscription) {
      this.langSubscription.unsubscribe();
    }
    this.scrollAnimationService.unobserveAll();
  }

  getDescriptionWithLink(text: string): string {
    return text.replace(
      /(Caixa Econômica Federal|CAIXA ECONÔMICA FEDERAL)/gi,
      '<a href="https://www.caixa.gov.br/" target="_blank" rel="noopener noreferrer" style="color: var(--accent-color); text-decoration: none; font-weight: 600;">$1</a>'
    );
  }

  private setupScrollAnimation(): void {
    setTimeout(() => {
      const elements = [this.experienceImage, this.experienceText].filter(el => el);
      this.scrollAnimationService.setupStaggeredAnimation(elements, 200, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      });
    }, 100);
  }
}
