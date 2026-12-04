import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { FsCheckboxGroupModule } from '@firestitch/checkboxgroup';
import { FsLabelModule } from '@firestitch/label';


@Component({
  selector: 'app-toggle',
  templateUrl: './toggle.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    JsonPipe,
    FormsModule,

    MatFormFieldModule,
    MatInputModule,

    FsCheckboxGroupModule,
    FsLabelModule,
  ],
})
export class ToggleComponent {

  public active = signal(true);
  public shared = signal(false);
  public notify = signal(true);
  public email = signal(true);
  public sms = signal(true);
  public phone = signal('555 0100');
  public digest = signal(false);
  public state = computed(() => ({
    active: this.active(),
    shared: this.shared(),
    notify: this.notify(),
    email: this.email(),
    digest: this.digest(),
    sms: this.sms(),
    phone: this.phone(),
  }));

}
