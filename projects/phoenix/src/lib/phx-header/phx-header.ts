// create the typescript for this component
import { Component, Input } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonIcon, IonButton, IonButtons } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { arrowBackOutline, closeOutline } from 'ionicons/icons';


@Component({
  selector: 'phx-header',
  imports: [IonHeader, IonToolbar, IonTitle, IonButton, IonButtons, CommonModule, IonIcon],
  templateUrl: './phx-header.html',
  styleUrls: ['../../styles/variables.css', './phx-header.scss'],
})
export class PhxHeader {
  @Input() title!: string;
  @Input() subtitle?: string;

  constructor() {

    addIcons({ arrowBackOutline, closeOutline })
  }
}   