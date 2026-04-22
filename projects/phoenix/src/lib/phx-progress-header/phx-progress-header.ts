import { Component, Input } from '@angular/core';
import { IonProgressBar } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'phx-progress-header',
  imports: [IonProgressBar, CommonModule],
  templateUrl: './phx-progress-header.html',
  styleUrls: ['../../styles/variables.css', './phx-progress-header.scss'],
})
export class PhxProgressHeader {
  @Input() progress = 0;
  @Input() title = '';
  @Input() subtitle = '';
  @Input() subText = '';
}
