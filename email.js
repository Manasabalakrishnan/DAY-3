const apiResponse = {
  status: 200,
  data: {
    users: [
      {
        user_id: 1,
        user_name: "John",
        user_email: "john@example.com",
        created_at: "2025-05-20",
        last_login: "2025-05-25"
      },
      {
        user_id: 2,
        user_name: "Alice",
        user_email: "alice@example.com",
        created_at: "2025-05-10",
        last_login: "2025-05-11"
      },
      {
        user_id: 3,
        user_name: "David",
        user_email: "david@example.com",
        created_at: "2025-05-24",
        last_login: "2025-05-26"
      }
    ]
  }
};


// TASK 1
// Destructure Nested Response

const { status, data: { users } } = apiResponse;

console.log("Status Code:");
console.log(status);

console.log("\nUsers:");
console.log(users);



// TASK 2 & 3
// Transform camelCase and add computed properties

function transformUsers(users) {
  return users.map(user => {

    // Destructuring user object
    const {
      user_id,
      user_name,
      user_email,
      created_at,
      last_login
    } = user;

    // Current date
    const currentDate = new Date("2025-05-26");

    // Convert created_at to date
    const createdDate = new Date(created_at);

    // Calculate difference in days
    const difference =
      (currentDate - createdDate) / (1000 * 60 * 60 * 24);

    return {
      userId: user_id,
      userName: user_name,
      userEmail: user_email,
      createdAt: created_at,
      lastLogin: last_login,

      // Computed Properties
      isNew: difference <= 7,
      isActive: last_login === "2025-05-26"
    };
  });
}

const transformedUsers = transformUsers(users);

console.log("\nTransformed Users:");
console.log(transformedUsers);