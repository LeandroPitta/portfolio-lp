import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('profileSection', { static: true }) profileSection!: ElementRef;
  @ViewChild('contentSection', { static: true }) contentSection!: ElementRef;

  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faEnvelope = faEnvelope;

  name = 'Leandro Pitta';
  profession = '';
  githubUrl = 'https://github.com/LeandroPitta';
  linkedinUrl = 'https://www.linkedin.com/in/leandro-pitta-659565171';
  email = 'lspitta@gmail.com';

  stacks = [
    'Java',
    'Spring',
    'Angular',
    'TypeScript',
    'JavaScript',
    'HTML',
    'CSS',
    'SQL',
  ];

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
      this.updateProfession();
    });

    this.updateProfession();
    this.setupScrollAnimation();
  }

  ngOnDestroy(): void {
    if (this.langSubscription) {
      this.langSubscription.unsubscribe();
    }
    this.scrollAnimationService.unobserveAll();
  }

  private updateProfession(): void {
    this.profession = this.translations[this.currentLang].profession;
  }

  private setupScrollAnimation(): void {
    setTimeout(() => {
      const elements = [this.profileSection, this.contentSection].filter(el => el);
      this.scrollAnimationService.setupStaggeredAnimation(elements, 200, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      });
    }, 100);
  }
}
