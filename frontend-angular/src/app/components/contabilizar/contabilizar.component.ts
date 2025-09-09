import { Component, ElementRef, ViewChild } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { faExternalLink } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { BaseComponent } from '../../shared/components/base.component';

@Component({
  selector: 'app-contabilizar',
  templateUrl: './contabilizar.component.html',
  styleUrls: ['./contabilizar.component.css']
})
export class ContabilizarComponent extends BaseComponent {
  @ViewChild('contabilizarSection', { static: true }) contabilizarSection!: ElementRef;
  @ViewChild('contabilizarImage', { static: true }) contabilizarImage!: ElementRef;
  @ViewChild('contabilizarText', { static: true }) contabilizarText!: ElementRef;

  faExternalLink = faExternalLink;
  faGithub = faGithub;

  constructor(
    languageService: LanguageService,
    scrollAnimationService: ScrollAnimationService
  ) {
    super(languageService, scrollAnimationService);
  }

  protected getAnimationElements(): ElementRef[] {
    return [this.contabilizarImage, this.contabilizarText];
  }
}