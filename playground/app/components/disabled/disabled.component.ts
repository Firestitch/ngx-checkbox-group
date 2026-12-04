import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';

import { FsCheckboxGroupModule } from '@firestitch/checkboxgroup';


@Component({
  selector: 'app-disabled',
  templateUrl: './disabled.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    JsonPipe,
    FormsModule,
    ReactiveFormsModule,

    MatButtonModule,

    FsCheckboxGroupModule,
  ],
})
export class DisabledComponent {

  public unchecked = signal(false);
  public checked = signal(true);
  public toggled = signal(true);
  public archived = new FormControl({ value: true, disabled: true });
  public archivedDisabled = signal(true);

  public toggleArchivedDisabled(): void {
    if (this.archived.disabled) {
      this.archived.enable();
    } else {
      this.archived.disable();
    }

    this.archivedDisabled.set(this.archived.disabled);
  }

}
