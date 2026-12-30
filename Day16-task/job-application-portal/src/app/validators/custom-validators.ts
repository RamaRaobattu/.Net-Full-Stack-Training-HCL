import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

// Name Validator
export function nameValidator(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) return null;

  return /^[a-zA-Z ]+$/.test(control.value)
    && control.value.trim().length > 0
    ? null
    : { invalidName: true };
}

// Email Domain Validator
export function emailDomainValidator(
  domains: string[]
): ValidatorFn {

  return (control: AbstractControl) => {

    if (!control.value) return null;

    const domain = control.value
      .split('@')[1]?.toLowerCase();

    return domains.includes(domain)
      ? null
      : { invalidDomain: true };
  };
}

// Password Strength Validator
export function passwordStrengthValidator(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value || '';
  const errors: ValidationErrors = {};

  if (value.length < 6)
    errors['minLength'] = true;

  if (!/[A-Z]/.test(value))
    errors['uppercase'] = true;

  if (!/[a-z]/.test(value))
    errors['lowercase'] = true;

  if (!/[0-9]/.test(value))
    errors['number'] = true;

  if (!/[^a-zA-Z0-9\s]/.test(value))
    errors['special'] = true;

  if (/\s/.test(value))
    errors['whitespace'] = true;

  return Object.keys(errors).length
    ? errors : null;
}

// Confirm Password Validator
export function passwordMatchValidator(
  group: AbstractControl
): ValidationErrors | null {

  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;

  return password === confirm
    ? null
    : { passwordMismatch: true };
}

// Minimum Age Validator
export function minimumAgeValidator(
  minAge: number
): ValidatorFn {

  return (control: AbstractControl) => {

    if (!control.value) return null;

    const dob = new Date(control.value);
    const today = new Date();

    let age = today.getFullYear()
      - dob.getFullYear();

    const month = today.getMonth()
      - dob.getMonth();

    if (
      month < 0 ||
      (month === 0 &&
       today.getDate() < dob.getDate())
    ) {
      age--;
    }

    return age >= minAge
      ? null
      : { minimumAge: true };
  };
}

// Username Validator
export function usernameValidator(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) return null;

  return /^[a-zA-Z][a-zA-Z0-9_]*$/.test(control.value)
    ? null
    : { invalidUsername: true };
}

// Duplicate Skills Validator
export function duplicateSkillsValidator(
  control: AbstractControl
): ValidationErrors | null {

  const skills = control.value || [];

  const names = skills
    .map((s: any) =>
      (s.skillName || '').trim().toLowerCase()
    )
    .filter((name: string) => name !== '');

  return new Set(names).size !== names.length
    ? { duplicateSkills: true }
    : null;
}

// GitHub URL Validator
export function githubValidator(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) return null;

  return /^https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/?$/
    .test(control.value)
    ? null
    : { invalidGithub: true };
}