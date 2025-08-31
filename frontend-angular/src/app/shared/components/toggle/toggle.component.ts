import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface ToggleOption {
  icon?: IconDefinition;
  text?: string;
  value: any;
}

@Component({
  selector: 'app-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.css']
})
export class ToggleComponent {
  @Input() leftOption!: ToggleOption;
  @Input() rightOption!: ToggleOption;
  @Input() checked: boolean = false;
  @Input() ballIcon?: IconDefinition;
  @Input() ariaLabel: string = 'Toggle switch';
  @Input() type: 'theme' | 'language' = 'theme';
  
  @Output() toggleChange = new EventEmitter<boolean>();

  onToggle(): void {
    this.checked = !this.checked;
    this.toggleChange.emit(this.checked);
  }

  get currentBallIcon(): IconDefinition | undefined {
    if (this.ballIcon) {
      return this.ballIcon;
    }
    
    if (this.type === 'theme') {
      return this.checked ? this.rightOption.icon : this.leftOption.icon;
    }
    
    return undefined;
  }
}
