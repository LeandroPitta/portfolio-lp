import { Component, ElementRef, ViewChild } from '@angular/core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { LanguageService, Language } from '../../services/language.service';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { BaseComponent } from '../../shared/components/base.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent extends BaseComponent {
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

  constructor(
    languageService: LanguageService,
    scrollAnimationService: ScrollAnimationService
  ) {
    super(languageService, scrollAnimationService);
  }

  protected override onComponentInit(): void {
    this.updateProfession();
  }

  protected override onLanguageChange(lang: Language): void {
    this.updateProfession();
  }

  protected getAnimationElements(): ElementRef[] {
    return [this.profileSection, this.contentSection];
  }

  private updateProfession(): void {
    this.profession = this.translations[this.currentLang].profession;
  }
}
