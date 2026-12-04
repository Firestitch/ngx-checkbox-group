import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { FsCheckboxGroupModule } from '@firestitch/checkboxgroup';
import { FsLabelModule } from '@firestitch/label';


@Component({
  selector: 'app-basic',
  templateUrl: './basic.component.html',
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
export class BasicComponent {

  public name = signal('Production');
  public active = signal(true);
  public preflight = signal(false);
  public locked = signal(false);
  public note = signal('');
  public state = computed(() => ({
    active: this.active(),
    preflight: this.preflight(),
    locked: this.locked(),
  }));

}
