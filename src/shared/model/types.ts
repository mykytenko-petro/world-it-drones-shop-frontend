export type UserResponse = {
	id: number;
	firstName: string;
	lastName?: string | null;
	patronymic?: string | null;
	email: string;
	birthDate?: string | null;
	phone?: string | null;
};
