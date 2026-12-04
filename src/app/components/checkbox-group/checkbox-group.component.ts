import {
  AfterContentInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ContentChildren,
  effect,
  forwardRef,
  inject,
  input,
  IterableChangeRecord,
  IterableDiffers,
  OnDestroy,
  output,
  QueryList,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { MatCheckbox, MatCheckboxChange } from '@angular/material/checkbox';

import { FsLabelModule } from '@firestitch/label';

import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { isEqual } from 'lodash-es';

import { FsCheckboxesComponent } from '../checkboxes/checkboxes.component';


/**
 * A multi-select over its options: fs-checkbox children with [value], or mat-checkbox children
 * with [value]. Its value is the array of the checked options' values.
 */
@Component({
  selector: 'fs-checkbox-group',
  templateUrl: './checkbox-group.component.html',
  styleUrls: ['./checkbox-group.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => FsCheckboxGroupComponent),
    multi: true,
  }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FsLabelModule,

    FsCheckboxesComponent,
  ],
  host: {
    class: 'fs-form-wrapper',
  },
})
export class FsCheckboxGroupComponent implements AfterContentInit, ControlValueAccessor, OnDestroy {

  @ContentChildren(MatCheckbox)
  public contentChildren: QueryList<MatCheckbox>;

  public readonly orientation = input<'horizontal' | 'vertical'>('vertical');
  public readonly position = input<'top' | 'center'>('top');
  public readonly label = input<string>();
  /**
   * true disables every option. On mat-checkbox options false also overrides their own
   * [disabled], as it always has; null leaves them their own.
   */
  public readonly disabled = input<boolean>(null);
  /** Makes every fs-checkbox option a slide toggle, unless the option sets its own toggle */
  public readonly toggle = input(false, { transform: booleanAttribute });
  public readonly compareWith = input<(o1: unknown, o2: unknown) => boolean>(
    (o1: unknown, o2: unknown) => isEqual(o1, o2),
  );
  public readonly change = output<unknown[]>();
  public readonly isDisabled = computed(() => !!this.disabled() || this._formDisabled());

  public onTouchedCallback: () => void;
  public onChangeCallback: (value: unknown[]) => void;

  private readonly _value = signal<unknown[]>([]);
  private readonly _formDisabled = signal(false);
  private readonly _destroy$ = new Subject<void>();
  private readonly _differChildren = inject(IterableDiffers).find([]).create<MatCheckbox>(null);
  // The disabled state last pushed onto the mat-checkbox options, see _initMatCheckboxDisabled()
  private _matCheckboxDisabled: boolean = null;

  constructor() {
    this._initMatCheckboxDisabled();
  }

  public ngAfterContentInit(): void {
    let changeDiff = this._differChildren.diff(this.contentChildren);
    if (changeDiff) {
      changeDiff.forEachAddedItem((change: IterableChangeRecord<MatCheckbox>) => {
        this._addCheckbox(change.item);
      });
    }

    this.contentChildren.changes
      .pipe(
        takeUntil(this._destroy$),
      )
      .subscribe((checkboxes: QueryList<MatCheckbox>) => {
        changeDiff = this._differChildren.diff(checkboxes);
        if (changeDiff) {
          changeDiff.forEachAddedItem((change: IterableChangeRecord<MatCheckbox>) => {
            setTimeout(() => {
              this._addCheckbox(change.item);
            });
          });
        }
      });
  }

  public isChecked(value: unknown): boolean {
    const compareWith = this.compareWith();

    return this._value().some((item: unknown) => compareWith(item, value));
  }

  /** Adds an option's value to the array or takes it out, then emits a new array */
  public setChecked(value: unknown, checked: boolean): void {
    const compareWith = this.compareWith();
    const others = this._value().filter((item: unknown) => !compareWith(item, value));
    const values = checked ? [...others, value] : others;

    this._value.set(values);
    this.onChangeCallback?.(values);
    this.change.emit(values);
  }

  public writeValue(value: unknown): void {
    if (Array.isArray(value)) {
      this._value.set(value);
    } else {
      this._value.set(value !== undefined && value !== null ? [value] : []);
    }

    if (this.contentChildren) {
      this.contentChildren.forEach((checkbox: MatCheckbox) => {
        this._toggleCheckbox(checkbox);
      });
    }
  }

  public registerOnChange(fn: (value: unknown[]) => void): void {
    this.onChangeCallback = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouchedCallback = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  public ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
  }

  // fs-checkbox options read isDisabled() themselves. mat-checkbox options are set: the group's
  // disabled input, or the form disabling the group, overrides each one's own [disabled]. When
  // neither applies, options the form had disabled are enabled again; otherwise each keeps its own.
  private _initMatCheckboxDisabled(): void {
    effect(() => {
      const disabled = this._formDisabled() || this.disabled();
      const previous = this._matCheckboxDisabled;
      this._matCheckboxDisabled = disabled;

      if (disabled === null && !previous) {
        return;
      }

      this.contentChildren?.forEach((checkbox: MatCheckbox) => {
        checkbox.disabled = !!disabled;
      });
    });
  }

  private _toggleCheckbox(checkbox: MatCheckbox): void {
    checkbox.checked = this.isChecked(checkbox.value);
  }

  private _addCheckbox(checkbox: MatCheckbox): void {
    if (this._matCheckboxDisabled !== null) {
      checkbox.disabled = this._matCheckboxDisabled;
    }

    this._toggleCheckbox(checkbox);

    checkbox.change
      .pipe(
        takeUntil(this._destroy$),
      )
      .subscribe((event: MatCheckboxChange) => {
        this.setChecked(checkbox.value, event.checked);
      });
  }
}
