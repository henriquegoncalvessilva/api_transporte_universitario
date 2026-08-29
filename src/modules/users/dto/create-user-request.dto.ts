export interface CreateUserRequest {
  email: string;
  password: string;

  student: {
    name: string;
    institution: string;
    course: string;
    educationLevel: string;
    phoneNumber: string;
    cpf: string;
    rg: string;
    address: string;
    enrollmentProof?: string;
    profilePicture?: string;
  };
}
