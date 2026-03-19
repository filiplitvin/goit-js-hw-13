const user = {
  hobby: "tennis",
  premium: true,
};

function countProps(obj) {
  return Object.keys(obj).length;
}

const { hobby, premium } = user;

const keys = Object.keys(user);
for (const key of keys) {
  console.log(`${key} ${user[key]}`);
}
