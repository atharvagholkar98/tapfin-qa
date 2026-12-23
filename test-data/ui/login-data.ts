export const loginData = {
  validUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  expectedErrors: {
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    emptyUsername: 'Epic sadface: Username is required',
  },
} as const;
