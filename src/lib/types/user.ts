// src/lib/types/user.ts
// khai bao kieu du lieu cho user, co the la mot object hoac null
export interface User {
	id: string;
	email: string;
	role: 'user' | 'admin';
}