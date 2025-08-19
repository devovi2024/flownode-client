const SessionHelper = {
  setToken: (token) => localStorage.setItem("token", token),
  getToken: () => localStorage.getItem("token"),
  removeToken: () => localStorage.removeItem("token"),

  setUserDetails: (user) => localStorage.setItem("user", JSON.stringify(user)),
  getUserDetails: () => JSON.parse(localStorage.getItem("user")),
  removeUserDetails: () => localStorage.removeItem("user"),

  logout: () => {
    SessionHelper.removeToken();
    SessionHelper.removeUserDetails();
  }
};

export default SessionHelper;
