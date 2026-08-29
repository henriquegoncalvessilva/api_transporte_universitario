export class UsersFindResponseDto {
  id!: string;
  role!: string;
  email!: string;
  createdAt!: Date;
  updatedAt!: Date;
  student!: {
    name: string;
    institution: string;
    course: string;
    educationLevel: string;
    phoneNumber: string;
    cpf: string;
    rg: string;
    address: string;
    enrollmentProof: string | null;
    profilePicture: string | null;
  } | null;
}
