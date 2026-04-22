import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonButton, IonIcon, IonCard, IonItem, IonChip, IonLabel } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';  

@Component({
  selector: 'phx-offering',
  imports: [IonButton, IonIcon, IonCard, IonItem, IonChip, IonLabel, CommonModule],
  templateUrl: './phx-offering.html',
  styleUrls: ['../../styles/variables.css', './phx-offering.scss'],
})
export class PhxOffering {
  @Input() title!: string;
  @Input() subtitle?: string;
  @Input() required = false;
  @Input() selected = false;
  @Input() icon = 'person';

  @Output() select = new EventEmitter<void>();
  @Output() learnMore = new EventEmitter<void>();

  onSelect() {
    this.select.emit();
    this.selected = !this.selected;
  }

  onLearnMore(event: Event) {
    event.stopPropagation();
    this.learnMore.emit();
  }
}