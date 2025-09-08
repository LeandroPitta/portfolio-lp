import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { Subscription } from 'rxjs';
import { faExternalLink } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-contratos',
  templateUrl: './contratos.component.html',
  styleUrls: ['./contratos.component.css']
})
export class ContratosComponent implements OnInit, OnDestroy {
  @ViewChild('contratosSection', { static: true }) contratosSection!: ElementRef;
  @ViewChild('contratosImage', { static: true }) contratosImage!: ElementRef;
  @ViewChild('contratosText', { static: true }) contratosText!: ElementRef;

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
      const elements = [this.contratosImage, this.contratosText].filter(el => el);
      this.scrollAnimationService.setupStaggeredAnimation(elements, 200, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      });
    }, 100);
  }
}
