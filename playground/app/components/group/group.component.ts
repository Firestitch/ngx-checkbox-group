import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatCheckboxModule } from '@angular/material/checkbox';

import { FsCheckboxGroupModule } from '@firestitch/checkboxgroup';


@Component({
  selector: 'app-group',
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    JsonPipe,
    FormsModule,

    MatCheckboxModule,

    FsCheckboxGroupModule,
  ],
})
export class GroupComponent {

  public readonly serviceTypes = [
    { name: 'Web', value: 'web', hint: 'Serves the app behind the load balancer.' },
    { name: 'Cron', value: 'cron', hint: null },
    { name: 'Worker', value: 'worker', hint: 'Runs the queued jobs.' },
  ];

  public services = signal<string[]>(['web']);
  public toggledServices = signal<string[]>(['web', 'queue']);
  public horizontalServices = signal<string[]>(['cron']);
  public matServices = signal<string[]>(['web']);
  public disableGroups = signal(false);

}
