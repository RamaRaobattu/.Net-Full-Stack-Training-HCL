import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { ApplicationService }
  from '../../services/application';

import {
  nameValidator,
  emailDomainValidator,
  passwordStrengthValidator,
  passwordMatchValidator,
  minimumAgeValidator,
  usernameValidator,
  duplicateSkillsValidator,
  githubValidator
} from '../../validators/custom-validators';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './apply.html'
})
export class Apply {

  applicationForm: FormGroup;

  success = false;

  qualifications = [
    'B.Tech', 'B.E', 'B.Sc',
    'BCA', 'MCA', 'M.Tech', 'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  currentYear = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private service: ApplicationService,
    private router: Router
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({

        fullName: ['', [
          Validators.required,
          Validators.minLength(3),
          nameValidator
        ]],

        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator([
            'gmail.com',
            'outlook.com',
            'yahoo.com'
          ])
        ]],

        phone: ['', [
          Validators.required,
          Validators.pattern(/^\d{10}$/)
        ]],

        dob: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],

        gender: ['', Validators.required],

        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],

        city: ['', Validators.required],

        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^\d{6}$/)
        ]]
      }),

      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: ['', [
          Validators.required,
          Validators.max(this.currentYear)
        ]],

        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]
      }),

      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['', Validators.required],

        yearsOfExperience: [0],

        previousCompany: [''],

        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']
      }),

      accountInformation: this.fb.group({

        username: ['', [
          Validators.required,
          Validators.minLength(5),
          usernameValidator
        ]],

        password: ['', [
          Validators.required,
          Validators.minLength(6),
          passwordStrengthValidator
        ]],

        confirmPassword: ['', Validators.required],

        terms: [false, Validators.requiredTrue]

      }, {
        validators: passwordMatchValidator
      }),

      skills: this.fb.array(
        [this.createSkill()],
        [duplicateSkillsValidator]
      ),

      projects: this.fb.array([])
    });

    this.setupExperienceValidation();
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray<any>;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray<any>;
  }

  get personal(): FormGroup {
    return this.applicationForm.get(
      'personalInformation'
    ) as FormGroup;
  }

  get education(): FormGroup {
    return this.applicationForm.get(
      'educationalInformation'
    ) as FormGroup;
  }

  get professional(): FormGroup {
    return this.applicationForm.get(
      'professionalInformation'
    ) as FormGroup;
  }

  get account(): FormGroup {
    return this.applicationForm.get(
      'accountInformation'
    ) as FormGroup;
  }

  createSkill(): FormGroup {

    return this.fb.group({

      skillName: ['', Validators.required],

      proficiency: ['', Validators.required]
    });
  }

  addSkill(): void {

    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  removeSkill(index: number): void {

    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  createProject(): FormGroup {

    return this.fb.group({

      title: ['', Validators.required],

      technologies: ['', Validators.required],

      description: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],

      github: ['', githubValidator]
    });
  }

  addProject(): void {
    this.projects.push(this.createProject());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  setupExperienceValidation(): void {

    this.professional.get('experienceType')
      ?.valueChanges.subscribe(value => {

        const years = this.professional
          .get('yearsOfExperience');

        const company = this.professional
          .get('previousCompany');

        const notice = this.professional
          .get('noticePeriod');

        if (value === 'Experienced') {

          years?.setValidators([
            Validators.required,
            Validators.min(1)
          ]);

          company?.setValidators(
            Validators.required
          );

          notice?.setValidators(
            Validators.required
          );

        } else {

          years?.clearValidators();
          company?.clearValidators();
          notice?.clearValidators();

          years?.setValue(0);
          company?.setValue('');
          notice?.setValue('');
        }

        years?.updateValueAndValidity();
        company?.updateValueAndValidity();
        notice?.updateValueAndValidity();
      });
  }

  isInvalid(
    group: FormGroup,
    field: string
  ): boolean {

    const control = group.get(field);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }

  isValid(
    group: FormGroup,
    field: string
  ): boolean {

    const control = group.get(field);

    return !!control &&
      control.valid &&
      (control.touched || control.dirty);
  }

  submit(): void {

    if (this.applicationForm.invalid) {

      this.applicationForm.markAllAsTouched();
      return;
    }

    const data = this.applicationForm.getRawValue();

    const application = {

      personalInformation: data.personalInformation,

      educationalInformation: data.educationalInformation,

      professionalInformation: data.professionalInformation,

      skills: data.skills,

      projects: data.projects,

      username: data.accountInformation.username
    };

    this.service.addApplication(application);

    this.success = true;

    this.resetForm();
  }

  resetForm(): void {

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.applicationForm.reset({
      accountInformation: {
        terms: false
      },
      professionalInformation: {
        yearsOfExperience: 0
      }
    });
  }

  loadSample(): void {

    this.applicationForm.patchValue({

      personalInformation: {
        fullName: 'John Smith',
        email: 'john@gmail.com',
        phone: '9876543210',
        city: 'Vijayawada',
        pinCode: '520001'
      }
    });
  }
}
