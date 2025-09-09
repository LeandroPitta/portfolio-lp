import { Component, ElementRef, ViewChild } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollAnimationService } from '../../services/scroll-animation.service';
import { faExternalLink } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { BaseComponent } from '../../shared/components/base.component';

@Component({
  selector: 'app-contratos',
  templateUrl: './contratos.component.html',
  styleUrls: ['./contratos.component.css']
})
export class ContratosComponent extends BaseComponent {
  @ViewChild('contratosSection', { static: true }) contratosSection!: ElementRef;
  @ViewChild('contratosImage', { static: true }) contratosImage!: ElementRef;
  @ViewChild('contratosText', { static: true }) contratosText!: ElementRef;

  faExternalLink = faExternalLink;
  faGithub = faGithub;

  constructor(
    languageService: LanguageService,
    scrollAnimationService: ScrollAnimationService
  ) {
    super(languageService, scrollAnimationService);
  }

  protected getAnimationElements(): ElementRef[] {
    return [this.contratosImage, this.contratosText];
  }
}
