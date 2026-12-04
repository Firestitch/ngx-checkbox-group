import { ChangeDetectionStrategy, Component } from '@angular/core';


/**
 * What belongs to an fs-checkbox option: a nested fs-checkbox, or a field that only applies when
 * the option is checked. It sits in the option's label column, under the hint, so a nested
 * fs-checkbox lines up with its parent's label at any depth.
 */
@Component({
  selector: 'fs-checkbox-content',
  template: '<ng-content></ng-content>',
  styleUrls: ['./checkbox-content.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class FsCheckboxContentComponent {}
