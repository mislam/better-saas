/** Better Auth `user.profile` — clients cannot set this; new accounts start empty. */
export const authUserProfileField = {
	type: "json",
	required: true,
	defaultValue: {},
	input: false,
} as const
