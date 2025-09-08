import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { Subscription } from 'rxjs';
import { faExternalLink } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-budget',
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.css']
})
export class BudgetComponent implements OnInit, OnDestroy {
  @ViewChild('budgetSection', { static: true }) budgetSection!: ElementRef;
  @ViewChild('budgetImage', { static: true }) budgetImage!: ElementRef;
  @ViewChild('budgetText', { static: true }) budgetText!: ElementRef;

  currentLang: Language = 'en';
  translations = translations;
  private langSubscription!: Subscription;

  faExternalLink = faExternalLink;
  faGithub = faGithub;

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

  private setupScrollAnimation(): void {
    setTimeout(() => {
      const elements = [this.budgetImage, this.budgetText].filter(el => el);
      this.scrollAnimationService.setupStaggeredAnimation(elements, 200, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      });
    }, 100);
  }
}
