const allUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
  { id: 4, name: "David Williams", email: "david@example.com" },
  { id: 5, name: "Eve Davis", email: "eve@example.com" },
  { id: 6, name: "Frank Miller", email: "frank@example.com" },
  { id: 7, name: "Grace Wilson", email: "grace@example.com" },
  { id: 8, name: "Hank Moore", email: "hank@example.com" },
  { id: 9, name: "Ivy Taylor", email: "ivy@example.com" },
  { id: 10, name: "Jack Anderson", email: "jack@example.com" },
  { id: 11, name: "Kelly Thomas", email: "kelly@example.com" },
  { id: 12, name: "Liam Jackson", email: "liam@example.com" },
  { id: 13, name: "Mia White", email: "mia@example.com" },
  { id: 14, name: "Noah Harris", email: "noah@example.com" },
  { id: 15, name: "Olivia Martin", email: "olivia@example.com" },
  { id: 16, name: "Peter Thompson", email: "peter@example.com" },
  { id: 17, name: "Quinn Garcia", email: "quinn@example.com" },
  { id: 18, name: "Rose Martinez", email: "rose@example.com" },
  { id: 19, name: "Sam Robinson", email: "sam@example.com" },
  { id: 20, name: "Tina Clark", email: "tina@example.com" },
  { id: 21, name: "Umar Rodriguez", email: "umar@example.com" },
  { id: 22, name: "Vera Lewis", email: "vera@example.com" },
  { id: 23, name: "Will Lee", email: "will@example.com" },
  { id: 24, name: "Xena Walker", email: "xena@example.com" },
  { id: 25, name: "Yara Hall", email: "yara@example.com" },
  { id: 26, name: "Zack Allen", email: "zack@example.com" },
];

export const fetchUsers = async (search = "", page = 1) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const pageSize = 5;
  const filteredUsers = allUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const startIndex = (page - 1) * pageSize;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + pageSize);

  return {
    data: paginatedUsers,
    total_pages: totalPages,
    current_page: page,
  };
};
