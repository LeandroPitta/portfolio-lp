import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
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
  private observer!: IntersectionObserver;

  constructor(private languageService: LanguageService) {}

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
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  getDescriptionWithLink(text: string): string {
    return text.replace(
      /(Caixa Econômica Federal|CAIXA ECONÔMICA FEDERAL)/gi,
      '<a href="https://www.caixa.gov.br/" target="_blank" rel="noopener noreferrer" style="color: var(--accent-color); text-decoration: none; font-weight: 600;">$1</a>'
    );
  }

  private setupScrollAnimation(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Observe elements when they're available
    setTimeout(() => {
      if (this.experienceImage?.nativeElement) {
        this.observer.observe(this.experienceImage.nativeElement);
      }
      if (this.experienceText?.nativeElement) {
        this.observer.observe(this.experienceText.nativeElement);
      }
    }, 100);
  }
}
