/** Better Auth `user.role` — clients cannot set this; new accounts default to `user`. */
export const authUserRoleField = {
	type: "string",
	required: true,
	defaultValue: "user",
	input: false,
} as const
