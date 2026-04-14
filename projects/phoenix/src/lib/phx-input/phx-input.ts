import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonInput, IonLabel, IonIcon, IonItem, IonInputPasswordToggle} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'phx-input',
    imports: [IonInput, IonLabel, IonIcon, IonItem, IonInputPasswordToggle, CommonModule],
  templateUrl: './phx-input.html',
  styleUrls: ['./phx-input.scss'],
})
export class PhxInput {
  @Input() label = '';
  @Input() type: String | null = null;
  @Input() value = '';
  @Input() icon: String | null = null;
  @Output() onValueChange = new EventEmitter<string>();


  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.onValueChange.emit(input.value);
  }

  togglePassword(): void {
    // console.log('fir');
    // if (this.icon === 'eye-off') {
    //   this.type = 'text';
    //   this.icon = 'eye';
    // } else {
    //   this.type = 'password';
    //   this.icon = 'eye-off';
    // }
  }
}
