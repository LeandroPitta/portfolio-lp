import { Component, ElementRef, ViewChild } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { BaseComponent } from '../../shared/components/base.component';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent extends BaseComponent {
  @ViewChild('experienceSection', { static: true }) experienceSection!: ElementRef;
  @ViewChild('experienceImage', { static: true }) experienceImage!: ElementRef;
  @ViewChild('experienceText', { static: true }) experienceText!: ElementRef;

  constructor(
    languageService: LanguageService,
    scrollAnimationService: ScrollAnimationService
  ) {
    super(languageService, scrollAnimationService);
  }

  protected getAnimationElements(): ElementRef[] {
    return [this.experienceImage, this.experienceText];
  }

  getDescriptionWithLink(text: string): string {
    return text.replace(
      /(Caixa Econômica Federal|CAIXA ECONÔMICA FEDERAL)/gi,
      '<a href="https://www.caixa.gov.br/" target="_blank" rel="noopener noreferrer" style="color: var(--accent-color); text-decoration: none; font-weight: 600;">$1</a>'
    );
  }
}
