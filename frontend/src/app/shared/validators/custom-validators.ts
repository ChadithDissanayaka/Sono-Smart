import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  /** Requires the control's value to equal another control's value (e.g. password confirmation). */
  static matchField(otherControlName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) return null;

      const otherControl = parent.get(otherControlName);
      if (!otherControl) return null;

      return control.value === otherControl.value ? null : { mismatch: true };
    };
  }

  /** Rejects a value that is only whitespace. */
  static notBlank(control: AbstractControl): ValidationErrors | null {
    if (typeof control.value === 'string' && control.value.trim().length === 0 && control.value.length > 0) {
      return { blank: true };
    }
    return null;
  }
}
