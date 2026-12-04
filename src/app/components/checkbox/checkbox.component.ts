import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  forwardRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { MatCheckbox, MatCheckboxChange } from '@angular/material/checkbox';
import { MatSlideToggle, MatSlideToggleChange } from '@angular/material/slide-toggle';

import { FsCheckboxGroupComponent } from '../checkbox-group/checkbox-group.component';
import { FsCheckboxHintComponent } from '../checkbox-hint/checkbox-hint.component';


let nextId = 0;

// An unset toggle follows the group, so only a bound value is read as a boolean
function toggleAttribute(value: unknown): boolean | undefined {
  return value === undefined || value === null ? undefined : booleanAttribute(value);
}

/**
 * One option: the control (checkbox, or slide toggle) on the left; on the right its label, the
 * fs-checkbox-hint under it and the fs-checkbox-content under that.
 */
@Component({
  selector: 'fs-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatCheckbox,
    MatSlideToggle,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FsCheckboxComponent),
      multi: true,
    },
    // A checkbox nested in this one's fs-checkbox-content answers to its own ngModel, never to
    // an fs-checkbox-group around this one
    { provide: FsCheckboxGroupComponent, useValue: null },
  ],
  host: {
    '[class.fs-checkbox-toggle]': 'isToggle()',
    '[class.fs-checkbox-disabled]': 'isDisabled()',
  },
})
export class FsCheckboxComponent implements ControlValueAccessor {

  /** A slide toggle instead of a checkbox. Unset, it follows the fs-checkbox-group's toggle. */
  public readonly toggle = input<boolean | undefined, unknown>(
    undefined,
    { transform: toggleAttribute },
  );
  public readonly disabled = input(false, { transform: booleanAttribute });
  /** What this option adds to the array of the fs-checkbox-group it is in */
  public readonly value = input<unknown>();

  public readonly id = `fs-checkbox-${nextId++}`;
  public readonly labelId = `${this.id}-label`;
  public readonly hint = contentChild(FsCheckboxHintComponent, { descendants: false });
  public readonly hintId = computed(() => this.hint()?.id ?? null);
  public readonly isToggle = computed(() => this.toggle() ?? this._group?.toggle() ?? false);
  public readonly isDisabled = computed(() => {
    return this.disabled() || this._formDisabled() || !!this._group?.isDisabled();
  });

  public readonly checked = computed(() => {
    return this._group ? this._group.isChecked(this.value()) : this._checked();
  });

  // The ids Material gives the native input and the switch button when the control's id is set
  // (MatCheckbox.inputId, MatSlideToggle.buttonId), so clicking the label toggles the control
  public readonly controlId = computed(() => {
    return this.isToggle() ? `${this.id}-button` : `${this.id}-input`;
  });

  private readonly _group = inject(FsCheckboxGroupComponent, { optional: true, skipSelf: true });
  private readonly _checked = signal(false);
  private readonly _formDisabled = signal(false);
  private _onChange: (checked: boolean) => void;
  private _onTouched: () => void;

  public changeChecked(event: MatCheckboxChange | MatSlideToggleChange): void {
    if (this._group) {
      this._group.setChecked(this.value(), event.checked);

      return;
    }

    this._checked.set(event.checked);
    this._onChange?.(event.checked);
  }

  public markTouched(): void {
    if (this._group) {
      this._group.onTouchedCallback?.();

      return;
    }

    this._onTouched?.();
  }

  public writeValue(value: unknown): void {
    this._checked.set(!!value);
  }

  public registerOnChange(fn: (checked: boolean) => void): void {
    this._onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this._onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

}
