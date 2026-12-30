export interface JobApplication {
  id: number;

  personalInformation: {
    fullName: string;
    email: string;
    phone: string;
    dob: string;
    gender: string;
    address: string;
    city: string;
    pinCode: string;
  };

  educationalInformation: {
    qualification: string;
    specialization: string;
    collegeName: string;
    graduationYear: number;
    percentage: number;
  };

  professionalInformation: {
    jobRole: string;
    experienceType: string;
    yearsOfExperience: number;
    previousCompany: string;
    expectedSalary: number;
    preferredLocation: string;
    noticePeriod: string;
  };

  skills: {
    skillName: string;
    proficiency: string;
  }[];

  projects: {
    title: string;
    technologies: string;
    description: string;
    github: string;
  }[];

  username: string;
}