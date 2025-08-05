import { Component, OnInit } from '@angular/core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { LanguageService, Language } from '../../services/language.service';
import { translations } from '../../i18n/translations';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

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
    'CSS'
  ];

  currentLang: Language = 'en';
  translations = translations;

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.languageService.getLanguage().subscribe(lang => {
      this.currentLang = lang;
      this.updateProfession();
    });

    this.updateProfession();
  }

  private updateProfession(): void {
    this.profession = this.translations[this.currentLang].profession;
  }
}
