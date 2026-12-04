import { ChangeDetectionStrategy, Component } from '@angular/core';


/**
 * Stacks fs-checkbox options with the spacing between them, so no caller adds gap classes. Nested
 * options go in a parent's fs-checkbox-content, in an fs-checkboxes of their own when several.
 */
@Component({
  selector: 'fs-checkboxes',
  template: '<ng-content></ng-content>',
  styleUrls: ['./checkboxes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class FsCheckboxesComponent {}
