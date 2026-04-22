import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonInput, IonLabel, IonIcon, IonItem, IonInputPasswordToggle} from '@ionic/angular/standalone';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'phx-input',
    imports: [IonInput, IonLabel, IonIcon, IonItem, IonInputPasswordToggle, CommonModule],
  templateUrl: './phx-input.html',
  styleUrls: ['../../styles/variables.css','./phx-input.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: PhxInput,
      multi: true,
    },
  ],
})
export class PhxInput implements ControlValueAccessor {
  @Input() label = '';
  @Input() type: String | null = null;
  @Input() value = '';
  @Input() icon: String | null = null;
  @Output() onValueChange = new EventEmitter<string>();

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};


  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(input.value);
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

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Implement if needed
  }
}
