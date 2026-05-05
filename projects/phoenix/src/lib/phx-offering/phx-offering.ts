import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonButton, IonIcon, IonCard, IonItem, IonChip, IonLabel } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';  
import { addIcons } from 'ionicons';
import { person, ellipseOutline, checkmarkCircle } from 'ionicons/icons';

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
  iconName = '';

  @Output() select = new EventEmitter<void>();
  @Output() learnMore = new EventEmitter<void>();

  constructor() {
    addIcons({ person, ellipseOutline, checkmarkCircle })
    // this.iconName = 'person';
  }

  ngOnInit() {
    console.log('oinint this.icon', this.icon);
    // // @ts-ignore
    // const icons = this.icon != null ? {person, ...{'person': this.icon}} : {person};

    // addIcons(icons)
    // this.iconName = 'person';
  }

  onSelect() {
    this.select.emit();
    this.selected = !this.selected;
  }

  onLearnMore(event: Event) {
    event.stopPropagation();
    this.learnMore.emit();
  }
}