import { ChangeDetectionStrategy, Component } from '@angular/core';


let nextId = 0;

/**
 * What an fs-checkbox option does, in small muted text under its label. The fs-checkbox
 * points its control's aria-describedby at this id, so a screen reader reads it after the label.
 */
@Component({
  selector: 'fs-checkbox-hint',
  template: '<ng-content></ng-content>',
  styleUrls: ['./checkbox-hint.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  host: {
    '[attr.id]': 'id',
  },
})
export class FsCheckboxHintComponent {

  public readonly id = `fs-checkbox-hint-${nextId++}`;

}
