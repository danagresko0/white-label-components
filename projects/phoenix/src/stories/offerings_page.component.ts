import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderComponent } from './header.component';
import type { User } from './user';
import { PhxHeader } from '../lib/phx-header/phx-header'; 
import { PhxOffering } from '../lib/phx-offering/phx-offering'; 
import { PhxProgressHeader } from '../lib/phx-progress-header/phx-progress-header'

@Component({
  selector: 'storybook-page',
  standalone: true,
  imports: [CommonModule, HeaderComponent, PhxOffering, PhxProgressHeader, PhxHeader],
  template: `<article class="offerings-page">
<phx-header></phx-header>
  <phx-progress-header
    title="{{translations.progressHeader.title}}"
    subtitle="{{translations.progressHeader.subtitle}}"
    progress="{{offeringsData.progressHeader.progress}}"
  ></phx-progress-header>
  <section class="storybook-page">
    <phx-offering
      *ngIf="offeringsData.offeringsList.individual.visible"
      required="offeringsData.offeringsList.individual.required"
      title="{{translations.offeringsList.individual.title}}"
      subtitle="{{translations.offeringsList.individual.subtitle}}"
      icon="{{ offeringsData.offeringsList.individual.icon }}"
      (select)="onSelect()"
      (learnMore)="onLearnMore($event)"
    ></phx-offering>
    <phx-offering
      *ngIf="offeringsData.offeringsList.crypto.visible"
      title="{{translations.offeringsList.crypto.title}}"
      subtitle="{{translations.offeringsList.crypto.subtitle}}"
      icon="{{ offeringsData.offeringsList.crypto.icon }}"
      (select)="onSelect()"
      (learnMore)="onLearnMore($event)"
    ></phx-offering>
    <phx-offering
      *ngIf="offeringsData.offeringsList.roth.visible"
      title="{{translations.offeringsList.roth.title}}"
      subtitle="{{translations.offeringsList.roth.subtitle}}"
      icon="{{ offeringsData.offeringsList.roth.icon }}"
      (select)="onSelect()"
      (learnMore)="onLearnMore($event)"
    ></phx-offering>
    <phx-offering
      *ngIf="offeringsData.offeringsList.traditional.visible"
      title="{{translations.offeringsList.traditional.title}}"
      subtitle="{{translations.offeringsList.traditional.subtitle}}"
      icon="{{ offeringsData.offeringsList.traditional.icon }}"
      (select)="onSelect()"
      (learnMore)="onLearnMore($event)"
    ></phx-offering>
        
    <ion-button
    class="register-button"
    expand="block">
    Learn More
  </ion-button>
  </section>
</article>`,
  styleUrls: ['./assets/storybook.styles.css'],
})
export class OfferingsPage {
  @Input() offeringsData = {};
  @Input() translations = {};
  @Output() onSelect = new EventEmitter<void>();
}
