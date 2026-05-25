const users = [
    {id: 1, name: 'Ice Man', email: 'Iceman@gmail.com', password:'assest1234' },
    {id: 2, name: 'Son Goku', email: 'sonGoku@gmail.com', password:'sayian234'},
    {id: 3, name: 'Satoru Gojo', email: 'Gojo@gmail.com', password: 'infinteVoid'}
];

function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

function createUser(email, password) {
  const newUser = {
    id: users.length + 1,
    email,
    password,
  };
  users.push(newUser);
  console.log('----------------------------------');
  console.log('NEW USER SIGNED UP:');
  console.log(`  ID       : ${newUser.id}`);
  console.log(`  Email    : ${newUser.email}`);
  console.log(`  Password : ${newUser.password}`);
  console.log('----------------------------------');
  return newUser;
}

module.exports = { findUserByEmail, createUser };