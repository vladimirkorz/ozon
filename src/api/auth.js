const roles = {
  0: "LOGIN",
  1: "USER",
  2: "MANAGER",
};

const users = [
  {
    id: 1,
    login: "user1",
    password: "user1",
    roleID: 1,
  },
  {
    id: 2,
    login: "manager1",
    password: "manager1",
    roleID: 2,
  },
];

export async function login(login, password) {
    const user = ;
    if (user){
        const {password, ...dtoUser} = user
        dtoUser.role = ;
        return Promise.resolve(dtoUser)

    }
    Promise.reject("user not found or wrong password")

}