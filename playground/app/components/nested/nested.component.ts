import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { FsCheckboxGroupModule } from '@firestitch/checkboxgroup';
import { FsLabelModule } from '@firestitch/label';


@Component({
  selector: 'app-nested',
  templateUrl: './nested.component.html',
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
export class NestedComponent {

  public preflight = signal(false);
  public upgrade = signal(true);
  public skipCronWait = signal(false);
  public deploy = signal(true);
  public notify = signal(true);
  public recipients = signal('ops@example.com');
  public restartWorkers = signal(true);
  public drainQueues = signal(false);
  public state = computed(() => ({
    preflight: this.preflight(),
    upgrade: this.upgrade(),
    skipCronWait: this.skipCronWait(),
    deploy: this.deploy(),
    notify: this.notify(),
    recipients: this.recipients(),
    restartWorkers: this.restartWorkers(),
    drainQueues: this.drainQueues(),
  }));

}
