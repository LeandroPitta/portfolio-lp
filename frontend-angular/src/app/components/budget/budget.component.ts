import { Component, ElementRef, ViewChild } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { faExternalLink } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { BaseComponent } from '../../shared/components/base.component';

@Component({
  selector: 'app-budget',
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.css']
})
export class BudgetComponent extends BaseComponent {
  @ViewChild('budgetSection', { static: true }) budgetSection!: ElementRef;
  @ViewChild('budgetImage', { static: true }) budgetImage!: ElementRef;
  @ViewChild('budgetText', { static: true }) budgetText!: ElementRef;

  faExternalLink = faExternalLink;
  faGithub = faGithub;

  constructor(
    languageService: LanguageService,
    scrollAnimationService: ScrollAnimationService
  ) {
    super(languageService, scrollAnimationService);
  }

  protected getAnimationElements(): ElementRef[] {
    return [this.budgetImage, this.budgetText];
  }
}
