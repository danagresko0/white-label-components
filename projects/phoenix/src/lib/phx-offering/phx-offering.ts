import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonButton, IonIcon, IonCard, IonItem, IonChip, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'phx-offering',
  imports: [IonButton, IonIcon, IonCard, IonItem, IonChip, IonLabel],
  templateUrl: './phx-offering.html',
  styleUrls: ['./phx-offering.scss'],
})
export class PhxOffering {
  @Input() title!: string;
  @Input() subtitle?: string;
  @Input() required = false;
  @Input() selected = false;
  @Input() icon = 'person-outline';

  @Output() select = new EventEmitter<void>();
  @Output() learnMore = new EventEmitter<void>();

  onSelect() {
    this.select.emit();
  }

  onLearnMore(event: Event) {
    event.stopPropagation();
    this.learnMore.emit();
  }
}