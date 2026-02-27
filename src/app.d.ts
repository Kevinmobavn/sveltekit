// See https://svelte.dev/docs/kit/types#app.d.ts
// khai bao cac kieu (type) du lieu cho app, nhu user, token, v.v.

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: User | null; // khai bao user co the la mot object hoac null
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
